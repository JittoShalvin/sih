import React, { useState } from 'react';
import { Container, Box, Tabs, Tab, ThemeProvider, createTheme, CssBaseline } from '@mui/material';
import Header from '../components/Layout/Header';
import AddQuestion from '../components/Exam/Teacher/AddQuestion';
import QuestionList from '../components/Exam/Teacher/QuestionList';
import StudentResults from '../components/Exam/Teacher/StudentResults';
import ADDAI from '../components/Exam/Teacher/AddAi';

// Create custom black and lavender theme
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
      default: 'linear-gradient(135deg, #0a0a0a 0%, #1a1a2e 25%, #16213e 50%, #0f0f23 75%, #000000 100%)',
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
    // Customize MUI components
    MuiContainer: {
      styleOverrides: {
        root: {
          background: 'linear-gradient(135deg, #0a0a0a 0%, #1a1a2e 25%, #16213e 50%, #0f0f23 75%, #000000 100%)',
          minHeight: '100vh'
        }
      }
    },
    MuiTabs: {
      styleOverrides: {
        root: {
          background: 'linear-gradient(135deg, rgba(0, 0, 0, 0.4) 0%, rgba(25, 25, 45, 0.6) 100%)',
          borderRadius: '15px',
          padding: '8px',
          border: '1px solid rgba(147, 112, 219, 0.2)',
          boxShadow: '0 4px 20px rgba(0, 0, 0, 0.3)',
          marginBottom: '20px'
        },
        indicator: {
          background: 'linear-gradient(90deg, #9370db 0%, #dda0dd 100%)',
          height: '3px',
          borderRadius: '3px'
        }
      }
    },
    MuiTab: {
      styleOverrides: {
        root: {
          color: '#c8c8c8',
          fontWeight: '600',
          fontSize: '14px',
          textTransform: 'none',
          minHeight: '48px',
          borderRadius: '10px',
          margin: '0 4px',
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
          }
        }
      }
    },
    MuiBox: {
      styleOverrides: {
        root: {
          '&.content-box': {
            background: 'linear-gradient(135deg, rgba(147, 112, 219, 0.05) 0%, rgba(75, 0, 130, 0.05) 100%)',
            borderRadius: '15px',
            border: '1px solid rgba(147, 112, 219, 0.2)',
            boxShadow: '0 4px 20px rgba(0, 0, 0, 0.2)',
            padding: '20px',
            minHeight: 'calc(100vh - 200px)'
          }
        }
      }
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          background: 'linear-gradient(135deg, rgba(0, 0, 0, 0.6) 0%, rgba(25, 25, 45, 0.8) 100%)',
          border: '1px solid rgba(147, 112, 219, 0.2)',
          boxShadow: '0 4px 20px rgba(0, 0, 0, 0.3)'
        }
      }
    },
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: '25px',
          textTransform: 'none',
          fontWeight: '600',
          padding: '10px 20px',
          transition: 'all 0.3s ease',
          '&:hover': {
            transform: 'translateY(-2px)',
            boxShadow: '0 6px 20px rgba(147, 112, 219, 0.4)'
          }
        },
        contained: {
          background: 'linear-gradient(135deg, #9370db 0%, #663399 100%)',
          '&:hover': {
            background: 'linear-gradient(135deg, #8a2be2 0%, #4b0082 100%)'
          }
        },
        outlined: {
          border: '2px solid rgba(147, 112, 219, 0.5)',
          color: '#dda0dd',
          '&:hover': {
            border: '2px solid #dda0dd',
            background: 'rgba(221, 160, 221, 0.08)'
          }
        }
      }
    },
    MuiTextField: {
      styleOverrides: {
        root: {
          '& .MuiOutlinedInput-root': {
            background: 'rgba(0, 0, 0, 0.3)',
            borderRadius: '10px',
            '& fieldset': {
              borderColor: 'rgba(147, 112, 219, 0.3)'
            },
            '&:hover fieldset': {
              borderColor: 'rgba(221, 160, 221, 0.5)'
            },
            '&.Mui-focused fieldset': {
              borderColor: '#dda0dd',
              boxShadow: '0 0 0 2px rgba(221, 160, 221, 0.2)'
            }
          },
          '& .MuiInputLabel-root': {
            color: '#c8c8c8',
            '&.Mui-focused': {
              color: '#dda0dd'
            }
          }
        }
      }
    }
  },
  typography: {
    fontFamily: '"Segoe UI", Tahoma, Geneva, Verdana, sans-serif',
    h1: {
      color: '#e6e6fa'
    },
    h2: {
      color: '#e6e6fa'
    },
    h3: {
      color: '#e6e6fa'
    },
    h4: {
      color: '#dda0dd'
    },
    h5: {
      color: '#dda0dd'
    },
    h6: {
      color: '#dda0dd'
    }
  }
});

const TeacherDashboard = () => {
  const [tabValue, setTabValue] = useState(0);
  const [refreshQuestions, setRefreshQuestions] = useState(0);

  const handleTabChange = (event, newValue) => {
    setTabValue(newValue);
  };

  const handleQuestionAdded = () => {
    setRefreshQuestions(prev => prev + 1);
  };

  return (
    <ThemeProvider theme={blackLavenderTheme}>
      <CssBaseline />
      <div style={{ 
        height: '100vh', 
        display: 'flex', 
        flexDirection: 'column',
        background: 'linear-gradient(135deg, #0a0a0a 0%, #1a1a2e 25%, #16213e 50%, #0f0f23 75%, #000000 100%)'
      }}>
        <Header />
        <Container 
          maxWidth={false} 
          sx={{ 
            flex: 1, 
            py: 3, 
            px: 3,
            display: 'flex', 
            flexDirection: 'column',
            background: 'transparent'
          }}
        >
          {/* Custom styled tabs section */}
          <Box sx={{ 
            borderBottom: 'none', 
            mb: 3,
            background: 'linear-gradient(135deg, rgba(0, 0, 0, 0.4) 0%, rgba(25, 25, 45, 0.6) 100%)',
            borderRadius: '15px',
            padding: '10px',
            border: '1px solid rgba(147, 112, 219, 0.2)',
            boxShadow: '0 4px 20px rgba(0, 0, 0, 0.3)'
          }}>
            <Tabs 
              value={tabValue} 
              onChange={handleTabChange}
              sx={{
                '& .MuiTabs-flexContainer': {
                  gap: '8px'
                }
              }}
            >
              <Tab 
                label="📝 Add Questions" 
                sx={{
                  fontSize: '15px',
                  fontWeight: '600',
                  color: '#c8c8c8',
                  '&.Mui-selected': {
                    color: '#dda0dd',
                    background: 'linear-gradient(135deg, rgba(221, 160, 221, 0.1) 0%, rgba(147, 112, 219, 0.1) 100%)'
                  }
                }}
              />
              <Tab 
                label="📋 Manage Questions" 
                sx={{
                  fontSize: '15px',
                  fontWeight: '600',
                  color: '#c8c8c8',
                  '&.Mui-selected': {
                    color: '#dda0dd',
                    background: 'linear-gradient(135deg, rgba(221, 160, 221, 0.1) 0%, rgba(147, 112, 219, 0.1) 100%)'
                  }
                }}
              />
              <Tab 
                label="📊 Student Results" 
                sx={{
                  fontSize: '15px',
                  fontWeight: '600',
                  color: '#c8c8c8',
                  '&.Mui-selected': {
                    color: '#dda0dd',
                    background: 'linear-gradient(135deg, rgba(221, 160, 221, 0.1) 0%, rgba(147, 112, 219, 0.1) 100%)'
                  }
                }}
              />
              <Tab 
                label="🤖 Add AI" 
                sx={{
                  fontSize: '15px',
                  fontWeight: '600',
                  color: '#c8c8c8',
                  '&.Mui-selected': {
                    color: '#dda0dd',
                    background: 'linear-gradient(135deg, rgba(221, 160, 221, 0.1) 0%, rgba(147, 112, 219, 0.1) 100%)'
                  }
                }}
              />
            </Tabs>
          </Box>

          {/* Content area with custom styling */}
          <Box 
            className="content-box"
            sx={{ 
              flex: 1, 
              overflow: 'auto',
              background: 'linear-gradient(135deg, rgba(147, 112, 219, 0.05) 0%, rgba(75, 0, 130, 0.05) 100%)',
              borderRadius: '15px',
              border: '1px solid rgba(147, 112, 219, 0.2)',
              boxShadow: '0 4px 20px rgba(0, 0, 0, 0.2)',
              padding: '25px',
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
            {tabValue === 0 && (
              <Box sx={{ 
                animation: 'fadeIn 0.3s ease-in',
                '@keyframes fadeIn': {
                  '0%': { opacity: 0, transform: 'translateY(10px)' },
                  '100%': { opacity: 1, transform: 'translateY(0)' }
                }
              }}>
                <AddQuestion onQuestionAdded={handleQuestionAdded} />
              </Box>
            )}
            
            {tabValue === 1 && (
              <Box sx={{ 
                animation: 'fadeIn 0.3s ease-in',
                '@keyframes fadeIn': {
                  '0%': { opacity: 0, transform: 'translateY(10px)' },
                  '100%': { opacity: 1, transform: 'translateY(0)' }
                }
              }}>
                <QuestionList refresh={refreshQuestions} />
              </Box>
            )}
            
            {tabValue === 2 && (
              <Box sx={{ 
                animation: 'fadeIn 0.3s ease-in',
                '@keyframes fadeIn': {
                  '0%': { opacity: 0, transform: 'translateY(10px)' },
                  '100%': { opacity: 1, transform: 'translateY(0)' }
                }
              }}>
                <StudentResults />
              </Box>
            )}
            
            {tabValue === 3 && (
              <Box sx={{ 
                animation: 'fadeIn 0.3s ease-in',
                '@keyframes fadeIn': {
                  '0%': { opacity: 0, transform: 'translateY(10px)' },
                  '100%': { opacity: 1, transform: 'translateY(0)' }
                }
              }}>
                <ADDAI />
              </Box>
            )}
          </Box>
        </Container>
      </div>
    </ThemeProvider>
  );
};

export default TeacherDashboard;
