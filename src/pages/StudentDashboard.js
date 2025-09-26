import React, { useState, useEffect } from 'react';
import { Container, Box, Tabs, Tab, ThemeProvider, createTheme, CssBaseline } from '@mui/material';
import EnhancedNavbar from '../components/Layout/EnhancedNavbar';
import ExamDashboard from '../components/Exam/Student/ExamDashboard';
import TakeExam from '../components/Exam/Student/TakeExam';
import MyResults from '../components/Exam/Student/MyResults';
import AIAgentsDashboard from '../components/Exam/Student/AgentDashboard';
import LiveKitWidget from "../components/LiveKit/LiveKitWidget";

// Create the same black and lavender theme
const blackLavenderTheme = createTheme({
  palette: {
    mode: 'dark',
    primary: {
      main: '#9370db', // Medium slate blue
      light: '#dda0dd', // Plum
      dark: '#663399', // Rebecca purple
      contrastText: '#ffffff'
    },
    secondary: {
      main: '#8a2be2', // Blue violet  
      light: '#d8bfd8', // Thistle
      dark: '#4b0082', // Indigo
      contrastText: '#ffffff'
    },
    background: {
      default: '#0a0a0a',
      paper: 'rgba(25, 25, 45, 0.8)'
    },
    text: {
      primary: '#e6e6fa', // Lavender
      secondary: '#d8bfd8', // Thistle
      disabled: 'rgba(230, 230, 250, 0.5)'
    },
    divider: 'rgba(147, 112, 219, 0.3)',
    action: {
      hover: 'rgba(221, 160, 221, 0.08)',
      selected: 'rgba(147, 112, 219, 0.16)',
      disabled: 'rgba(230, 230, 250, 0.3)'
    }
  },
  components: {
    MuiBox: {
      styleOverrides: {
        root: {
          '&.main-container': {
            background: 'linear-gradient(135deg, #0a0a0a 0%, #1a1a2e 25%, #16213e 50%, #0f0f23 75%, #000000 100%)'
          },
          '&.tab-container': {
            background: 'linear-gradient(135deg, rgba(0, 0, 0, 0.4) 0%, rgba(25, 25, 45, 0.6) 100%)',
            borderBottom: '1px solid rgba(147, 112, 219, 0.3)',
            boxShadow: '0 2px 10px rgba(0, 0, 0, 0.3)'
          },
          '&.content-container': {
            background: 'transparent'
          }
        }
      }
    },
    MuiTabs: {
      styleOverrides: {
        root: {
          '& .MuiTabs-indicator': {
            background: 'linear-gradient(90deg, #9370db 0%, #dda0dd 100%)',
            height: '3px',
            borderRadius: '3px'
          }
        }
      }
    },
    MuiTab: {
      styleOverrides: {
        root: {
          color: '#c8c8c8',
          fontWeight: '600',
          fontSize: '15px',
          textTransform: 'none',
          minHeight: '50px',
          margin: '0 8px',
          borderRadius: '10px',
          transition: 'all 0.3s ease',
          '&:hover': {
            color: '#dda0dd',
            background: 'rgba(221, 160, 221, 0.08)',
            transform: 'translateY(-1px)'
          },
          '&.Mui-selected': {
            color: '#dda0dd',
            fontWeight: '700',
            background: 'rgba(147, 112, 219, 0.1)'
          },
          '&.Mui-disabled': {
            color: 'rgba(200, 200, 200, 0.3)'
          }
        }
      }
    },
    MuiContainer: {
      styleOverrides: {
        root: {
          background: 'transparent'
        }
      }
    }
  },
  typography: {
    fontFamily: '"Segoe UI", Tahoma, Geneva, Verdana, sans-serif'
  }
});

const StudentDashboard = () => {
  const [tabValue, setTabValue] = useState(0);
  const [currentExam, setCurrentExam] = useState(null);
  const [selectedAgent, setSelectedAgent] = useState(null);
  const [showVoiceChat, setShowVoiceChat] = useState(false);

  useEffect(() => {
    const savedTab = localStorage.getItem('dashboardTab');
    if (savedTab) {
      setTabValue(parseInt(savedTab));
      localStorage.removeItem('dashboardTab');
    }
  }, []);

  const handleTabChange = (event, newValue) => {
    setTabValue(newValue);
    if (newValue !== 1) {
      setCurrentExam(null);
    }
  };

  const handleStartExam = (subject) => {
    setCurrentExam(subject);
    setTabValue(1);
  };

  const handleExamComplete = (results) => {
    setCurrentExam(null);
    setTabValue(2);
  };

  const handleStartAgent = (agentTitle) => {
    setSelectedAgent(agentTitle);
    setShowVoiceChat(true);
  };

  const modalStyles = {
    modalOverlay: {
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      background: 'linear-gradient(135deg, rgba(10, 10, 10, 0.95) 0%, rgba(26, 26, 46, 0.95) 25%, rgba(22, 33, 62, 0.95) 50%, rgba(15, 15, 35, 0.95) 75%, rgba(0, 0, 0, 0.95) 100%)',
      backdropFilter: 'blur(10px)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      zIndex: 1000,
      animation: 'fadeIn 0.3s ease'
    },
    modalContainer: {
      width: '90%',
      maxWidth: '800px',
      maxHeight: '90vh',
      background: 'linear-gradient(135deg, rgba(147, 112, 219, 0.05) 0%, rgba(75, 0, 130, 0.05) 100%)',
      borderRadius: '20px',
      border: '2px solid rgba(147, 112, 219, 0.3)',
      boxShadow: '0 20px 40px rgba(147, 112, 219, 0.3), 0 0 100px rgba(221, 160, 221, 0.2)',
      animation: 'slideUp 0.3s ease',
      overflow: 'hidden'
    }
  };

  return (
    <ThemeProvider theme={blackLavenderTheme}>
      <CssBaseline />
      <style>
        {`
          @keyframes fadeIn {
            from { opacity: 0; }
            to { opacity: 1; }
          }
          @keyframes slideUp {
            from { opacity: 0; transform: translateY(20px); }
            to { opacity: 1; transform: translateY(0); }
          }
          
          body {
            background: linear-gradient(135deg, #0a0a0a 0%, #1a1a2e 25%, #16213e 50%, #0f0f23 75%, #000000 100%) !important;
          }
        `}
      </style>
      
      <Box 
        className="main-container"
        sx={{ 
          height: '100vh', 
          display: 'flex', 
          flexDirection: 'column',
          overflow: 'hidden',
          background: 'linear-gradient(135deg, #0a0a0a 0%, #1a1a2e 25%, #16213e 50%, #0f0f23 75%, #000000 100%)'
        }}
      >
        <EnhancedNavbar />
        
        <Box 
          className="tab-container"
          sx={{ 
            borderBottom: 'none',
            background: 'linear-gradient(135deg, rgba(0, 0, 0, 0.4) 0%, rgba(25, 25, 45, 0.6) 100%)',
            zIndex: 10,
            flexShrink: 0,
            boxShadow: '0 2px 10px rgba(0, 0, 0, 0.3)',
            padding: '10px 0'
          }}
        >
          <Container maxWidth={false}>
            <Tabs 
              value={tabValue} 
              onChange={handleTabChange}
              sx={{
                '& .MuiTabs-flexContainer': {
                  gap: '8px',
                  justifyContent: 'center'
                }
              }}
            >
              <Tab 
                label="📚 Available Exams" 
                sx={{
                  fontSize: '15px',
                  fontWeight: '600',
                  padding: '12px 20px'
                }}
              />
              <Tab 
                label="✏️ Take Exam" 
                disabled={!currentExam}
                sx={{
                  fontSize: '15px',
                  fontWeight: '600',
                  padding: '12px 20px'
                }}
              />
              <Tab 
                label="📊 My Results" 
                sx={{
                  fontSize: '15px',
                  fontWeight: '600',
                  padding: '12px 20px'
                }}
              />
              <Tab 
                label="🤖 AI Agents" 
                sx={{
                  fontSize: '15px',
                  fontWeight: '600',
                  padding: '12px 20px'
                }}
              />
            </Tabs>
          </Container>
        </Box>

        <Box 
          className="content-container"
          sx={{ 
            flex: 1,
            overflow: 'hidden',
            position: 'relative'
          }}
        >
          {tabValue === 0 && (
            <Box 
              sx={{ 
                height: '100%', 
                overflow: 'auto',
                animation: 'fadeIn 0.3s ease',
                '@keyframes fadeIn': {
                  '0%': { opacity: 0, transform: 'translateY(10px)' },
                  '100%': { opacity: 1, transform: 'translateY(0)' }
                },
                '&::-webkit-scrollbar': {
                  width: '8px'
                },
                '&::-webkit-scrollbar-track': {
                  background: 'rgba(0, 0, 0, 0.2)',
                  borderRadius: '4px'
                },
                '&::-webkit-scrollbar-thumb': {
                  background: 'rgba(221, 160, 221, 0.4)',
                  borderRadius: '4px',
                  '&:hover': {
                    background: 'rgba(221, 160, 221, 0.6)'
                  }
                }
              }}
            >
              <ExamDashboard onStartExam={handleStartExam} />
            </Box>
          )}
          
          {tabValue === 1 && currentExam && (
            <Box 
              sx={{ 
                height: '100%', 
                overflow: 'auto',
                animation: 'fadeIn 0.3s ease',
                '@keyframes fadeIn': {
                  '0%': { opacity: 0, transform: 'translateY(10px)' },
                  '100%': { opacity: 1, transform: 'translateY(0)' }
                },
                '&::-webkit-scrollbar': {
                  width: '8px'
                },
                '&::-webkit-scrollbar-track': {
                  background: 'rgba(0, 0, 0, 0.2)',
                  borderRadius: '4px'
                },
                '&::-webkit-scrollbar-thumb': {
                  background: 'rgba(221, 160, 221, 0.4)',
                  borderRadius: '4px',
                  '&:hover': {
                    background: 'rgba(221, 160, 221, 0.6)'
                  }
                }
              }}
            >
              <TakeExam 
                subject={currentExam} 
                onExamComplete={handleExamComplete}
              />
            </Box>
          )}
          
          {tabValue === 2 && (
            <Box 
              sx={{ 
                height: '100%',
                overflow: 'auto',
                background: 'linear-gradient(135deg, rgba(147, 112, 219, 0.1) 0%, rgba(102, 51, 153, 0.1) 100%)',
                animation: 'fadeIn 0.3s ease',
                '@keyframes fadeIn': {
                  '0%': { opacity: 0, transform: 'translateY(10px)' },
                  '100%': { opacity: 1, transform: 'translateY(0)' }
                },
                '&::-webkit-scrollbar': {
                  width: '8px'
                },
                '&::-webkit-scrollbar-track': {
                  background: 'rgba(0, 0, 0, 0.2)',
                  borderRadius: '4px'
                },
                '&::-webkit-scrollbar-thumb': {
                  background: 'rgba(221, 160, 221, 0.4)',
                  borderRadius: '4px',
                  '&:hover': {
                    background: 'rgba(221, 160, 221, 0.6)'
                  }
                }
              }}
            >
              <MyResults />
            </Box>
          )}

          {tabValue === 3 && (
            <Box 
              sx={{ 
                height: '100%', 
                overflow: 'auto',
                animation: 'fadeIn 0.3s ease',
                '@keyframes fadeIn': {
                  '0%': { opacity: 0, transform: 'translateY(10px)' },
                  '100%': { opacity: 1, transform: 'translateY(0)' }
                },
                '&::-webkit-scrollbar': {
                  width: '8px'
                },
                '&::-webkit-scrollbar-track': {
                  background: 'rgba(0, 0, 0, 0.2)',
                  borderRadius: '4px'
                },
                '&::-webkit-scrollbar-thumb': {
                  background: 'rgba(221, 160, 221, 0.4)',
                  borderRadius: '4px',
                  '&:hover': {
                    background: 'rgba(221, 160, 221, 0.6)'
                  }
                }
              }}
            >
              <AIAgentsDashboard onStartAgent={handleStartAgent} />
            </Box>
          )}
        </Box>

        {/* Enhanced Voice Chat Modal with Black & Lavender Theme */}
        {showVoiceChat && selectedAgent && (
          <div style={modalStyles.modalOverlay}>
            <div style={modalStyles.modalContainer}>
              {/* Modal Header */}
              <div style={{
                padding: '20px 25px',
                borderBottom: '2px solid rgba(147, 112, 219, 0.3)',
                background: 'linear-gradient(135deg, rgba(147, 112, 219, 0.08) 0%, rgba(75, 0, 130, 0.08) 100%)',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center'
              }}>
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px'
                }}>
                  <div style={{
                    width: '40px',
                    height: '40px',
                    background: 'linear-gradient(135deg, #9370db 0%, #8a2be2 100%)',
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '18px'
                  }}>
                    🤖
                  </div>
                  <div>
                    <h3 style={{
                      margin: '0',
                      color: '#dda0dd',
                      fontSize: '1.4rem',
                      fontWeight: '700'
                    }}>
                      AI Voice Assistant
                    </h3>
                    <p style={{
                      margin: '0',
                      color: '#c8c8c8',
                      fontSize: '14px'
                    }}>
                      {selectedAgent}
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => setShowVoiceChat(false)}
                  style={{
                    background: 'linear-gradient(135deg, #dc143c 0%, #8b0000 100%)',
                    border: 'none',
                    borderRadius: '50%',
                    width: '35px',
                    height: '35px',
                    color: 'white',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '16px',
                    fontWeight: 'bold',
                    transition: 'all 0.3s ease',
                    boxShadow: '0 2px 10px rgba(220, 20, 60, 0.3)'
                  }}
                  onMouseOver={(e) => {
                    e.target.style.transform = 'scale(1.1)';
                    e.target.style.boxShadow = '0 4px 15px rgba(220, 20, 60, 0.5)';
                  }}
                  onMouseOut={(e) => {
                    e.target.style.transform = 'scale(1)';
                    e.target.style.boxShadow = '0 2px 10px rgba(220, 20, 60, 0.3)';
                  }}
                >
                  ✕
                </button>
              </div>
              
              {/* LiveKit Widget Container */}
              <div style={{
                height: 'calc(90vh - 100px)',
                overflow: 'hidden'
              }}>
                <LiveKitWidget 
                  setShowSupport={setShowVoiceChat}
                  agentTitle={selectedAgent}
                />
              </div>
            </div>
          </div>
        )}
      </Box>
    </ThemeProvider>
  );
};

export default StudentDashboard;
