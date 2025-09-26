import React, { useState, useCallback, useEffect } from 'react';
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
  Search,
  Server,
  Wifi,
  WifiOff
} from 'lucide-react';
import './App.css';

// Configure axios base URL
const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:8057';
axios.defaults.baseURL = API_BASE_URL;

function App() {
  const [pdfUploaded, setPdfUploaded] = useState(false);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState({ message: '', type: '' });
  const [summary, setSummary] = useState('');
  const [keyElements, setKeyElements] = useState('');
  const [question, setQuestion] = useState('');
  const [answer, setAnswer] = useState('');
  const [fileName, setFileName] = useState('');
  const [apiConnected, setApiConnected] = useState(false);

  // Check API connection on component mount
  useEffect(() => {
    checkApiConnection();
    const interval = setInterval(checkApiConnection, 30000);
    return () => clearInterval(interval);
  }, []);

  const checkApiConnection = async () => {
    try {
      await axios.get('/api/health', { timeout: 5000 });
      setApiConnected(true);
    } catch (error) {
      setApiConnected(false);
      console.error('API connection failed:', error);
    }
  };

  // File upload handler
  const onDrop = useCallback(async (acceptedFiles) => {
    const file = acceptedFiles[0];
    if (!file) return;

    if (file.type !== 'application/pdf') {
      setStatus({ message: '❌ Please upload a PDF file only', type: 'error' });
      return;
    }

    if (file.size > 50 * 1024 * 1024) {
      setStatus({ message: '❌ File too large. Maximum size is 50MB', type: 'error' });
      return;
    }

    setLoading(true);
    setStatus({ message: '📤 Uploading and processing PDF...', type: 'info' });

    const formData = new FormData();
    formData.append('pdf_file', file);

    try {
      const response = await axios.post('/api/upload', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
        timeout: 60000,
      });

      if (response.data.success) {
        setStatus({ 
          message: `✅ ${response.data.message} (${response.data.text_length} characters extracted)`, 
          type: 'success' 
        });
        setPdfUploaded(true);
        setFileName(response.data.filename);
        clearResults();
      }
    } catch (error) {
      const errorMessage = error.response?.data?.error || error.message;
      setStatus({ message: `❌ Upload failed: ${errorMessage}`, type: 'error' });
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

  const clearResults = () => {
    setSummary('');
    setKeyElements('');
    setAnswer('');
  };

  // Generate summary
  const generateSummary = async () => {
    if (!pdfUploaded) return;

    setLoading(true);
    setStatus({ message: '🧠 Generating AI summary...', type: 'info' });
    
    try {
      const response = await axios.post('/api/summarize', {}, { timeout: 120000 });
      
      if (response.data.summary) {
        setSummary(response.data.summary);
        setStatus({ message: '✅ Summary generated successfully!', type: 'success' });
      }
    } catch (error) {
      const errorMessage = error.response?.data?.error || error.message;
      setStatus({ message: `❌ Summary failed: ${errorMessage}`, type: 'error' });
    } finally {
      setLoading(false);
    }
  };

  // Extract key elements
  const extractElements = async () => {
    if (!pdfUploaded) return;

    setLoading(true);
    setStatus({ message: '🔍 Extracting key elements...', type: 'info' });
    
    try {
      const response = await axios.post('/api/extract_elements', {}, { timeout: 120000 });
      
      if (response.data.key_elements) {
        setKeyElements(response.data.key_elements);
        setStatus({ message: '✅ Key elements extracted successfully!', type: 'success' });
      }
    } catch (error) {
      const errorMessage = error.response?.data?.error || error.message;
      setStatus({ message: `❌ Extraction failed: ${errorMessage}`, type: 'error' });
    } finally {
      setLoading(false);
    }
  };

  // Ask question
  const askQuestion = async () => {
    if (!pdfUploaded || !question.trim()) {
      setStatus({ message: '❌ Please enter a question', type: 'error' });
      return;
    }

    setLoading(true);
    setStatus({ message: '💭 Processing your question...', type: 'info' });
    
    try {
      const response = await axios.post('/api/ask_question', {
        question: question.trim()
      }, { timeout: 120000 });
      
      if (response.data.answer) {
        setAnswer(response.data.answer);
        setStatus({ message: '✅ Question answered successfully!', type: 'success' });
        setQuestion('');
      }
    } catch (error) {
      const errorMessage = error.response?.data?.error || error.message;
      setStatus({ message: `❌ Question failed: ${errorMessage}`, type: 'error' });
    } finally {
      setLoading(false);
    }
  };

  // Clear PDF
  const clearPDF = async () => {
    setLoading(true);
    setStatus({ message: '🧹 Clearing PDF...', type: 'info' });
    
    try {
      const response = await axios.post('/api/clear');
      
      if (response.data.success) {
        setStatus({ message: '✅ PDF cleared successfully', type: 'success' });
        setPdfUploaded(false);
        setFileName('');
        clearResults();
        setQuestion('');
      }
    } catch (error) {
      const errorMessage = error.response?.data?.error || error.message;
      setStatus({ message: `❌ Clear failed: ${errorMessage}`, type: 'error' });
    } finally {
      setLoading(false);
    }
  };

  // Handle Enter key in question input
  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !loading) {
      askQuestion();
    }
  };

  const formatText = (text) => {
    return text.split('\n').map((line, index) => (
      <React.Fragment key={index}>
        {line}
        {index < text.split('\n').length - 1 && <br />}
      </React.Fragment>
    ));
  };

  return (
    <div className="app">
      <div className="container">
        {/* API Connection Status */}
        <div className={`api-status ${apiConnected ? 'connected' : 'disconnected'}`}>
          {apiConnected ? <Wifi size={16} /> : <WifiOff size={16} />}
          <span>{apiConnected ? 'Connected to API' : 'API Disconnected'}</span>
        </div>

        {/* Header */}
        <header className="header">
          <div className="header-content">
            <Brain className="header-icon" size={48} />
            <h1>PDF Analyzer with Gemini AI</h1>
            <p>Upload, Analyze, and Chat with your PDF documents</p>
          </div>
        </header>

        {/* Upload Section */}
        <div className="upload-section">
          <div 
            {...getRootProps()} 
            className={`dropzone ${isDragActive ? 'active' : ''} ${!apiConnected ? 'disabled' : ''}`}
          >
            <input {...getInputProps()} disabled={!apiConnected} />
            <Upload size={48} className="upload-icon" />
            <div className="upload-content">
              <button className="upload-button" disabled={!apiConnected}>
                📁 Choose PDF File
              </button>
              <p className="upload-text">
                {!apiConnected 
                  ? "Please wait for API connection..." 
                  : isDragActive 
                    ? "Drop your PDF here..." 
                    : "Drag and drop or click to upload your PDF file (Max 50MB)"
                }
              </p>
              {fileName && (
                <p className="file-name">
                  📄 Current file: {fileName}
                </p>
              )}
            </div>
          </div>

          {/* Status Message */}
          {status.message && (
            <div className={`status ${status.type}`}>
              {status.type === 'success' ? (
                <CheckCircle size={20} />
              ) : status.type === 'info' ? (
                <Server size={20} />
              ) : (
                <AlertCircle size={20} />
              )}
              <span>{status.message}</span>
            </div>
          )}
        </div>

        {/* Action Buttons */}
        <div className="actions">
          <button 
            className="btn btn-primary" 
            onClick={generateSummary}
            disabled={!pdfUploaded || loading || !apiConnected}
          >
            <FileText size={20} />
            Generate Summary
          </button>
          <button 
            className="btn btn-secondary" 
            onClick={extractElements}
            disabled={!pdfUploaded || loading || !apiConnected}
          >
            <Key size={20} />
            Extract Key Elements
          </button>
          <button 
            className="btn btn-danger" 
            onClick={clearPDF}
            disabled={!pdfUploaded || loading || !apiConnected}
          >
            <Trash2 size={20} />
            Clear PDF
          </button>
        </div>

        {/* Question Section */}
        <div className="question-section">
          <h3>
            <MessageCircle size={24} />
            Ask Questions About Your PDF
          </h3>
          <div className="question-input-group">
            <input
              type="text"
              className="question-input"
              placeholder="Type your question here..."
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              onKeyPress={handleKeyPress}
              disabled={!pdfUploaded || loading || !apiConnected}
            />
            <button 
              className="btn btn-primary question-btn"
              onClick={askQuestion}
              disabled={!pdfUploaded || loading || !question.trim() || !apiConnected}
            >
              <Search size={20} />
              Ask
            </button>
          </div>
        </div>

        {/* Loading Indicator */}
        {loading && (
          <div className="loading">
            <Loader className="spinner" size={30} />
            <span>Processing your request...</span>
          </div>
        )}

        {/* Results Sections */}
        {summary && (
          <div className="result-section">
            <h3>
              <FileText size={24} />
              Topic Summary
            </h3>
            <div className="result-content">
              {formatText(summary)}
            </div>
          </div>
        )}

        {keyElements && (
          <div className="result-section">
            <h3>
              <Key size={24} />
              Key Elements
            </h3>
            <div className="result-content">
              {formatText(keyElements)}
            </div>
          </div>
        )}

        {answer && (
          <div className="result-section">
            <h3>
              <MessageCircle size={24} />
              Answer
            </h3>
            <div className="result-content">
              {formatText(answer)}
            </div>
          </div>
        )}

        {/* Footer */}
        <footer className="footer">
          <p>Powered by Google Gemini AI • Built with React</p>
        </footer>
      </div>
    </div>
  );
}

export default App;
