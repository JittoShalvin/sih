import React, { useState, useCallback } from 'react';
import axios from 'axios';
import { useDropzone } from 'react-dropzone';
import { 
  Upload, 
  FileText, 
  Key, 
  MessageCircle, 
  Trash2, 
  CheckCircle, 
  AlertCircle, 
  Loader,
  Brain,
  Search
} from 'lucide-react';

function App() {
  const [pdfUploaded, setPdfUploaded] = useState(false);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState({ message: '', type: '' });
  const [summary, setSummary] = useState('');
  const [keyElements, setKeyElements] = useState('');
  const [question, setQuestion] = useState('');
  const [answer, setAnswer] = useState('');
  const [fileName, setFileName] = useState('');

  // Markdown formatter function
  const formatMarkdownText = (text) => {
    if (!text) return '';
    
    const lines = text.split('\n');
    const formattedLines = lines.map((line, index) => {
      // Handle headings (# ## ### etc.)
      if (line.match(/^#{1,6}\s/)) {
        const level = line.match(/^#{1,6}/)[0].length;
        const headingText = line.replace(/^#{1,6}\s/, '');
        const headingStyle = {
          fontSize: level === 1 ? '1.8rem' : level === 2 ? '1.5rem' : level === 3 ? '1.3rem' : '1.1rem',
          fontWeight: '700',
          color: '#dda0dd',
          margin: '20px 0 15px 0',
          padding: '10px 0',
          borderBottom: level <= 2 ? '2px solid rgba(221, 160, 221, 0.3)' : 'none',
          display: 'block'
        };
        return (
          <div key={index} style={headingStyle}>
            {formatInlineMarkdown(headingText)}
          </div>
        );
      }
      
      // Handle regular paragraphs
      if (line.trim()) {
        return (
          <p key={index} style={{ 
            margin: '12px 0', 
            lineHeight: '1.7',
            fontSize: '15px',
            color: '#e0e0e0'
          }}>
            {formatInlineMarkdown(line)}
          </p>
        );
      }
      
      return <br key={index} />;
    });
    
    return formattedLines;
  };

  // Format inline markdown (bold, italic, etc.)
  const formatInlineMarkdown = (text) => {
    text = text.replace(/\*\*(.*?)\*\*/g, '<strong style="color: #f0d0f0; font-weight: 700;">$1</strong>');
    text = text.replace(/__(.*?)__/g, '<strong style="color: #f0d0f0; font-weight: 700;">$1</strong>');
    text = text.replace(/\*(.*?)\*/g, '<em style="color: #e6c7e6; font-style: italic;">$1</em>');
    text = text.replace(/_(.*?)_/g, '<em style="color: #e6c7e6; font-style: italic;">$1</em>');
    text = text.replace(/`(.*?)`/g, '<code style="background: rgba(221, 160, 221, 0.1); color: #dda0dd; padding: 2px 6px; border-radius: 4px; font-family: monospace; font-size: 0.9em;">$1</code>');
    text = text.replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2" style="color: #dda0dd; text-decoration: underline;" target="_blank">$1</a>');
    
    return <span dangerouslySetInnerHTML={{ __html: text }} />;
  };

  // File upload handler
  const onDrop = useCallback(async (acceptedFiles) => {
    const file = acceptedFiles[0];
    if (!file) return;

    if (file.type !== 'application/pdf') {
      setStatus({ message: 'Please upload a PDF file only', type: 'error' });
      return;
    }

    setLoading(true);
    setStatus({ message: '', type: '' });

    const formData = new FormData();
    formData.append('pdf_file', file);

    try {
      const response = await axios.post('/upload', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });

      if (response.data.success) {
        setStatus({ 
          message: `✅ ${response.data.message} (${response.data.text_length} characters extracted)`, 
          type: 'success' 
        });
        setPdfUploaded(true);
        setFileName(response.data.filename);
        setSummary('');
        setKeyElements('');
        setAnswer('');
      } else {
        setStatus({ message: `❌ ${response.data.error}`, type: 'error' });
        setPdfUploaded(false);
      }
    } catch (error) {
      setStatus({ 
        message: `❌ Error uploading file: ${error.response?.data?.error || error.message}`, 
        type: 'error' 
      });
      setPdfUploaded(false);
    } finally {
      setLoading(false);
    }
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'application/pdf': ['.pdf']
    },
    multiple: false,
    maxSize: 50 * 1024 * 1024,
  });

  const generateSummary = async () => {
    if (!pdfUploaded) return;

    setLoading(true);
    try {
      const response = await axios.post('/summarize');
      
      if (response.data.summary) {
        setSummary(response.data.summary);
      } else {
        setStatus({ message: `❌ ${response.data.error}`, type: 'error' });
      }
    } catch (error) {
      setStatus({ 
        message: `❌ Error generating summary: ${error.response?.data?.error || error.message}`, 
        type: 'error' 
      });
    } finally {
      setLoading(false);
    }
  };

  const extractElements = async () => {
    if (!pdfUploaded) return;

    setLoading(true);
    try {
      const response = await axios.post('/extract_elements');
      
      if (response.data.key_elements) {
        setKeyElements(response.data.key_elements);
      } else {
        setStatus({ message: `❌ ${response.data.error}`, type: 'error' });
      }
    } catch (error) {
      setStatus({ 
        message: `❌ Error extracting elements: ${error.response?.data?.error || error.message}`, 
        type: 'error' 
      });
    } finally {
      setLoading(false);
    }
  };

  const askQuestion = async () => {
    if (!pdfUploaded || !question.trim()) {
      setStatus({ message: '❌ Please enter a question', type: 'error' });
      return;
    }

    setLoading(true);
    try {
      const response = await axios.post('/ask_question', {
        question: question.trim()
      });
      
      if (response.data.answer) {
        setAnswer(response.data.answer);
        setQuestion('');
      } else {
        setStatus({ message: `❌ ${response.data.error}`, type: 'error' });
      }
    } catch (error) {
      setStatus({ 
        message: `❌ Error asking question: ${error.response?.data?.error || error.message}`, 
        type: 'error' 
      });
    } finally {
      setLoading(false);
    }
  };

  const clearPDF = async () => {
    setLoading(true);
    try {
      const response = await axios.post('/clear');
      
      if (response.data.success) {
        setStatus({ message: '✅ PDF cleared successfully', type: 'success' });
        setPdfUploaded(false);
        setFileName('');
        setSummary('');
        setKeyElements('');
        setAnswer('');
        setQuestion('');
      } else {
        setStatus({ message: '❌ Error clearing PDF', type: 'error' });
      }
    } catch (error) {
      setStatus({ 
        message: `❌ Error: ${error.response?.data?.error || error.message}`, 
        type: 'error' 
      });
    } finally {
      setLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      askQuestion();
    }
  };

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #0a0a0a 0%, #1a1a2e 25%, #16213e 50%, #0f0f23 75%, #000000 100%)',
      fontFamily: '"Segoe UI", Tahoma, Geneva, Verdana, sans-serif',
      color: '#e6e6fa',
      padding: '0',
      margin: '0'
    }}>
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        padding: '20px',
        minHeight: '100vh'
      }}>
        
        {/* Header */}
        <header style={{
          textAlign: 'center',
          marginBottom: '40px',
          padding: '40px 20px',
          background: 'linear-gradient(135deg, rgba(147, 112, 219, 0.1) 0%, rgba(75, 0, 130, 0.1) 100%)',
          borderRadius: '20px',
          border: '1px solid rgba(147, 112, 219, 0.3)',
          boxShadow: '0 8px 32px rgba(147, 112, 219, 0.2)'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '20px' }}>
            <Brain 
              size={48} 
              style={{ 
                marginRight: '15px', 
                color: '#d8bfd8',
                filter: 'drop-shadow(0 0 10px rgba(216, 191, 216, 0.5))'
              }} 
            />
            <h1 style={{
              margin: '0',
              fontSize: '2.5rem',
              fontWeight: '700',
              background: 'linear-gradient(135deg, #e6e6fa 0%, #d8bfd8 50%, #dda0dd 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text'
            }}>
              PDF Analyzer with Gemini AI
            </h1>
          </div>
          <p style={{
            margin: '0',
            fontSize: '1.2rem',
            color: '#c8c8c8',
            fontWeight: '300'
          }}>
            Upload, Analyze, and Chat with your PDF documents
          </p>
        </header>

        {/* Upload Section */}
        <div style={{ marginBottom: '30px' }}>
          <div 
            {...getRootProps()} 
            style={{
              border: isDragActive ? '3px dashed #dda0dd' : '2px dashed rgba(147, 112, 219, 0.5)',
              borderRadius: '15px',
              padding: '40px',
              textAlign: 'center',
              background: isDragActive 
                ? 'linear-gradient(135deg, rgba(221, 160, 221, 0.1) 0%, rgba(147, 112, 219, 0.1) 100%)'
                : 'linear-gradient(135deg, rgba(0, 0, 0, 0.6) 0%, rgba(25, 25, 45, 0.8) 100%)',
              cursor: 'pointer',
              transition: 'all 0.3s ease',
              boxShadow: isDragActive 
                ? '0 0 30px rgba(221, 160, 221, 0.3)' 
                : '0 4px 20px rgba(0, 0, 0, 0.3)'
            }}
          >
            <input {...getInputProps()} />
            <Upload 
              size={48} 
              style={{ 
                color: '#dda0dd', 
                marginBottom: '20px',
                filter: 'drop-shadow(0 0 10px rgba(221, 160, 221, 0.5))'
              }} 
            />
            <div>
              <button style={{
                background: 'linear-gradient(135deg, #9370db 0%, #8a2be2 100%)',
                color: 'white',
                border: 'none',
                padding: '12px 30px',
                borderRadius: '25px',
                fontSize: '16px',
                fontWeight: '600',
                cursor: 'pointer',
                marginBottom: '15px',
                boxShadow: '0 4px 15px rgba(147, 112, 219, 0.3)',
                transition: 'all 0.3s ease'
              }}>
                📁 Choose PDF File
              </button>
              <p style={{
                margin: '10px 0',
                color: '#b8b8b8',
                fontSize: '14px'
              }}>
                {isDragActive 
                  ? "Drop your PDF here..." 
                  : "Drag and drop or click to upload your PDF file (Max 50MB)"
                }
              </p>
              {fileName && (
                <p style={{
                  margin: '10px 0',
                  color: '#dda0dd',
                  fontSize: '14px',
                  fontWeight: '500'
                }}>
                  📄 Current file: {fileName}
                </p>
              )}
            </div>
          </div>

          {status.message && (
            <div style={{
              display: 'flex',
              alignItems: 'center',
              padding: '12px 20px',
              marginTop: '15px',
              borderRadius: '10px',
              background: status.type === 'success' 
                ? 'linear-gradient(135deg, rgba(50, 205, 50, 0.1) 0%, rgba(34, 139, 34, 0.1) 100%)'
                : 'linear-gradient(135deg, rgba(220, 20, 60, 0.1) 0%, rgba(139, 0, 0, 0.1) 100%)',
              border: status.type === 'success' 
                ? '1px solid rgba(50, 205, 50, 0.3)'
                : '1px solid rgba(220, 20, 60, 0.3)',
              color: status.type === 'success' ? '#90ee90' : '#f08080'
            }}>
              {status.type === 'success' ? (
                <CheckCircle size={20} style={{ marginRight: '10px' }} />
              ) : (
                <AlertCircle size={20} style={{ marginRight: '10px' }} />
              )}
              <span style={{ fontSize: '14px' }}>{status.message}</span>
            </div>
          )}
        </div>

        {/* Action Buttons */}
        <div style={{
          display: 'flex',
          gap: '15px',
          marginBottom: '30px',
          flexWrap: 'wrap',
          justifyContent: 'center'
        }}>
          <button 
            onClick={generateSummary}
            disabled={!pdfUploaded || loading}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              padding: '12px 24px',
              background: (!pdfUploaded || loading) 
                ? 'rgba(100, 100, 100, 0.3)' 
                : 'linear-gradient(135deg, #9370db 0%, #663399 100%)',
              color: (!pdfUploaded || loading) ? '#666' : 'white',
              border: 'none',
              borderRadius: '25px',
              fontSize: '14px',
              fontWeight: '600',
              cursor: (!pdfUploaded || loading) ? 'not-allowed' : 'pointer',
              transition: 'all 0.3s ease',
              boxShadow: (!pdfUploaded || loading) 
                ? 'none' 
                : '0 4px 15px rgba(147, 112, 219, 0.3)'
            }}
          >
            <FileText size={20} />
            Generate Summary
          </button>
          
          <button 
            onClick={extractElements}
            disabled={!pdfUploaded || loading}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              padding: '12px 24px',
              background: (!pdfUploaded || loading) 
                ? 'rgba(100, 100, 100, 0.3)' 
                : 'linear-gradient(135deg, #8a2be2 0%, #4b0082 100%)',
              color: (!pdfUploaded || loading) ? '#666' : 'white',
              border: 'none',
              borderRadius: '25px',
              fontSize: '14px',
              fontWeight: '600',
              cursor: (!pdfUploaded || loading) ? 'not-allowed' : 'pointer',
              transition: 'all 0.3s ease',
              boxShadow: (!pdfUploaded || loading) 
                ? 'none' 
                : '0 4px 15px rgba(138, 43, 226, 0.3)'
            }}
          >
            <Key size={20} />
            Extract Key Elements
          </button>
          
          <button 
            onClick={clearPDF}
            disabled={!pdfUploaded || loading}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              padding: '12px 24px',
              background: (!pdfUploaded || loading) 
                ? 'rgba(100, 100, 100, 0.3)' 
                : 'linear-gradient(135deg, #dc143c 0%, #8b0000 100%)',
              color: (!pdfUploaded || loading) ? '#666' : 'white',
              border: 'none',
              borderRadius: '25px',
              fontSize: '14px',
              fontWeight: '600',
              cursor: (!pdfUploaded || loading) ? 'not-allowed' : 'pointer',
              transition: 'all 0.3s ease',
              boxShadow: (!pdfUploaded || loading) 
                ? 'none' 
                : '0 4px 15px rgba(220, 20, 60, 0.3)'
            }}
          >
            <Trash2 size={20} />
            Clear PDF
          </button>
        </div>

        {/* Question Section */}
        <div style={{
          marginBottom: '30px',
          padding: '25px',
          background: 'linear-gradient(135deg, rgba(0, 0, 0, 0.4) 0%, rgba(25, 25, 45, 0.6) 100%)',
          borderRadius: '15px',
          border: '1px solid rgba(147, 112, 219, 0.2)',
          boxShadow: '0 4px 20px rgba(0, 0, 0, 0.3)'
        }}>
          <h3 style={{
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            margin: '0 0 20px 0',
            color: '#dda0dd',
            fontSize: '1.3rem',
            fontWeight: '600'
          }}>
            <MessageCircle size={24} />
            Ask Questions About Your PDF
          </h3>
          <div style={{ display: 'flex', gap: '10px', alignItems: 'stretch' }}>
            <input
              type="text"
              placeholder="Type your question here..."
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              onKeyPress={handleKeyPress}
              disabled={!pdfUploaded || loading}
              style={{
                flex: 1,
                padding: '12px 16px',
                background: 'rgba(0, 0, 0, 0.6)',
                border: '1px solid rgba(147, 112, 219, 0.3)',
                borderRadius: '25px',
                color: '#e6e6fa',
                fontSize: '14px',
                outline: 'none',
                transition: 'all 0.3s ease'
              }}
            />
            <button 
              onClick={askQuestion}
              disabled={!pdfUploaded || loading || !question.trim()}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                padding: '12px 20px',
                background: (!pdfUploaded || loading || !question.trim()) 
                  ? 'rgba(100, 100, 100, 0.3)' 
                  : 'linear-gradient(135deg, #9370db 0%, #663399 100%)',
                color: (!pdfUploaded || loading || !question.trim()) ? '#666' : 'white',
                border: 'none',
                borderRadius: '25px',
                fontSize: '14px',
                fontWeight: '600',
                cursor: (!pdfUploaded || loading || !question.trim()) ? 'not-allowed' : 'pointer',
                transition: 'all 0.3s ease',
                boxShadow: (!pdfUploaded || loading || !question.trim()) 
                  ? 'none' 
                  : '0 4px 15px rgba(147, 112, 219, 0.3)'
              }}
            >
              <Search size={20} />
              Ask
            </button>
          </div>
        </div>

        {/* Loading Indicator */}
        {loading && (
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '15px',
            padding: '20px',
            marginBottom: '20px',
            background: 'linear-gradient(135deg, rgba(147, 112, 219, 0.1) 0%, rgba(75, 0, 130, 0.1) 100%)',
            borderRadius: '15px',
            border: '1px solid rgba(147, 112, 219, 0.2)'
          }}>
            <Loader 
              size={30} 
              style={{ 
                color: '#dda0dd',
                animation: 'spin 1s linear infinite'
              }} 
            />
            <span style={{ color: '#c8c8c8', fontSize: '16px' }}>
              Processing your request...
            </span>
          </div>
        )}

        {/* PRIORITY ORDER: Answer FIRST, then Summary, then Key Elements */}
        
        {/* 1. ANSWER SECTION - HIGHEST PRIORITY */}
        {answer && (
          <div style={{
            marginBottom: '25px',
            padding: '30px',
            background: 'linear-gradient(135deg, rgba(147, 112, 219, 0.08) 0%, rgba(72, 61, 139, 0.08) 100%)',
            borderRadius: '15px',
            border: '2px solid rgba(147, 112, 219, 0.4)',
            boxShadow: '0 8px 25px rgba(147, 112, 219, 0.3)',
            position: 'relative'
          }}>
            {/* Priority indicator */}
            <div style={{
              position: 'absolute',
              top: '-1px',
              left: '-1px',
              right: '-1px',
              height: '4px',
              background: 'linear-gradient(90deg, #9370db 0%, #dda0dd 100%)',
              borderRadius: '15px 15px 0 0'
            }}></div>
            
            <h3 style={{
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              margin: '0 0 25px 0',
              color: '#dda0dd',
              fontSize: '1.5rem',
              fontWeight: '700',
              borderBottom: '2px solid rgba(147, 112, 219, 0.4)',
              paddingBottom: '12px'
            }}>
              <MessageCircle size={28} />
              💬 Your Answer
            </h3>
            <div style={{
              fontSize: '16px',
              lineHeight: '1.7',
              maxHeight: '600px',
              overflowY: 'auto',
              padding: '10px 0',
              background: 'rgba(221, 160, 221, 0.03)',
              borderRadius: '8px',
              padding: '20px'
            }}>
              {formatMarkdownText(answer)}
            </div>
          </div>
        )}

        {/* 2. SUMMARY SECTION - SECOND PRIORITY */}
        {summary && (
          <div style={{
            marginBottom: '25px',
            padding: '30px',
            background: 'linear-gradient(135deg, rgba(147, 112, 219, 0.05) 0%, rgba(75, 0, 130, 0.05) 100%)',
            borderRadius: '15px',
            border: '1px solid rgba(147, 112, 219, 0.2)',
            boxShadow: '0 4px 20px rgba(0, 0, 0, 0.2)'
          }}>
            <h3 style={{
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              margin: '0 0 25px 0',
              color: '#dda0dd',
              fontSize: '1.4rem',
              fontWeight: '600',
              borderBottom: '2px solid rgba(221, 160, 221, 0.3)',
              paddingBottom: '10px'
            }}>
              <FileText size={24} />
              📋 Topic Summary
            </h3>
            <div style={{
              fontSize: '15px',
              lineHeight: '1.7',
              maxHeight: '600px',
              overflowY: 'auto',
              padding: '10px 0'
            }}>
              {formatMarkdownText(summary)}
            </div>
          </div>
        )}

        {/* 3. KEY ELEMENTS SECTION - THIRD PRIORITY */}
        {keyElements && (
          <div style={{
            marginBottom: '25px',
            padding: '30px',
            background: 'linear-gradient(135deg, rgba(138, 43, 226, 0.05) 0%, rgba(75, 0, 130, 0.05) 100%)',
            borderRadius: '15px',
            border: '1px solid rgba(138, 43, 226, 0.2)',
            boxShadow: '0 4px 20px rgba(0, 0, 0, 0.2)'
          }}>
            <h3 style={{
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              margin: '0 0 25px 0',
              color: '#dda0dd',
              fontSize: '1.4rem',
              fontWeight: '600',
              borderBottom: '2px solid rgba(138, 43, 226, 0.3)',
              paddingBottom: '10px'
            }}>
              <Key size={24} />
              🔑 Key Elements
            </h3>
            <div style={{
              fontSize: '15px',
              lineHeight: '1.7',
              maxHeight: '600px',
              overflowY: 'auto',
              padding: '10px 0'
            }}>
              {formatMarkdownText(keyElements)}
            </div>
          </div>
        )}

        {/* Footer */}
        <footer style={{
          textAlign: 'center',
          padding: '30px 20px',
          marginTop: '40px',
          borderTop: '1px solid rgba(147, 112, 219, 0.2)',
          color: '#9090a0',
          fontSize: '14px'
        }}>
          <p style={{ margin: '0' }}>
            Powered by Google Gemini AI • Built with React
          </p>
        </footer>
      </div>

      <style jsx>{`
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
        
        input:focus {
          border-color: #dda0dd !important;
          box-shadow: 0 0 0 2px rgba(221, 160, 221, 0.2) !important;
        }
        
        button:hover:not(:disabled) {
          transform: translateY(-2px);
          box-shadow: 0 6px 20px rgba(147, 112, 219, 0.4) !important;
        }
        
        *::placeholder {
          color: #8080a0 !important;
        }
        
        div::-webkit-scrollbar {
          width: 8px;
        }
        
        div::-webkit-scrollbar-track {
          background: rgba(0, 0, 0, 0.2);
          border-radius: 4px;
        }
        
        div::-webkit-scrollbar-thumb {
          background: rgba(221, 160, 221, 0.4);
          border-radius: 4px;
        }
        
        div::-webkit-scrollbar-thumb:hover {
          background: rgba(221, 160, 221, 0.6);
        }
      `}</style>
    </div>
  );
}

export default App;
