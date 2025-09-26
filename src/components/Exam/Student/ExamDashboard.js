import React, { useState, useEffect } from 'react';
import {
  Paper,
  Typography,
  Grid,
  Card,
  CardContent,
  Button,
  Chip,
  Box,
  Alert,
  Container,
  Fade,
  ThemeProvider,
  createTheme,
  CssBaseline,
} from '@mui/material';
import { School, Assignment, PlayArrow, Quiz, Schedule, Grade, Sparkles } from '@mui/icons-material';
import { questionAPI } from '../../../services/api';

// Black and Lavender Theme
const blackLavenderTheme = createTheme({
  palette: {
    mode: 'dark',
    primary: {
      main: '#9370db',
      light: '#dda0dd',
      dark: '#663399',
      contrastText: '#ffffff'
    },
    secondary: {
      main: '#8a2be2',
      light: '#d8bfd8',
      dark: '#4b0082',
      contrastText: '#ffffff'
    },
    background: {
      default: '#0a0a0a',
      paper: 'rgba(25, 25, 45, 0.8)'
    },
    text: {
      primary: '#e6e6fa',
      secondary: '#d8bfd8'
    },
    divider: 'rgba(147, 112, 219, 0.3)'
  },
  typography: {
    fontFamily: '"Segoe UI", Tahoma, Geneva, Verdana, sans-serif'
  }
});

const ExamDashboard = ({ onStartExam }) => {
  const [subjects, setSubjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Subject themes with lavender variations
  const getSubjectTheme = (index) => {
    const themes = [
      {
        name: 'Midnight Purple',
        primary: '#9370db',
        secondary: '#8a2be2',
        gradient: 'linear-gradient(135deg, #9370db 0%, #8a2be2 100%)',
        shadow: 'rgba(147, 112, 219, 0.4)',
        light: 'rgba(147, 112, 219, 0.1)',
        accent: '#dda0dd',
        dark: '#663399'
      },
      {
        name: 'Deep Lavender',
        primary: '#8a2be2',
        secondary: '#9932cc',
        gradient: 'linear-gradient(135deg, #8a2be2 0%, #9932cc 100%)',
        shadow: 'rgba(138, 43, 226, 0.4)',
        light: 'rgba(138, 43, 226, 0.1)',
        accent: '#ba55d3',
        dark: '#4b0082'
      },
      {
        name: 'Royal Plum',
        primary: '#9932cc',
        secondary: '#8b008b',
        gradient: 'linear-gradient(135deg, #9932cc 0%, #8b008b 100%)',
        shadow: 'rgba(153, 50, 204, 0.4)',
        light: 'rgba(153, 50, 204, 0.1)',
        accent: '#da70d6',
        dark: '#6a0dad'
      },
      {
        name: 'Violet Dreams',
        primary: '#7b68ee',
        secondary: '#6a5acd',
        gradient: 'linear-gradient(135deg, #7b68ee 0%, #6a5acd 100%)',
        shadow: 'rgba(123, 104, 238, 0.4)',
        light: 'rgba(123, 104, 238, 0.1)',
        accent: '#9370db',
        dark: '#483d8b'
      },
      {
        name: 'Orchid Magic',
        primary: '#da70d6',
        secondary: '#d8bfd8',
        gradient: 'linear-gradient(135deg, #da70d6 0%, #d8bfd8 100%)',
        shadow: 'rgba(218, 112, 214, 0.4)',
        light: 'rgba(218, 112, 214, 0.1)',
        accent: '#dda0dd',
        dark: '#9370db'
      },
      {
        name: 'Mystic Indigo',
        primary: '#6a5acd',
        secondary: '#4b0082',
        gradient: 'linear-gradient(135deg, #6a5acd 0%, #4b0082 100%)',
        shadow: 'rgba(106, 90, 205, 0.4)',
        light: 'rgba(106, 90, 205, 0.1)',
        accent: '#8a2be2',
        dark: '#2e0054'
      }
    ];
    return themes[index % themes.length];
  };

  useEffect(() => {
    fetchSubjects();
  }, []);

  const fetchSubjects = async () => {
    try {
      const response = await questionAPI.getAllQuestions();
      const questions = response.data;
      
      const subjectMap = {};
      questions.forEach(question => {
        if (!subjectMap[question.subject]) {
          subjectMap[question.subject] = {
            name: question.subject,
            questions: [],
            totalMarks: 0,
          };
        }
        subjectMap[question.subject].questions.push(question);
        subjectMap[question.subject].totalMarks += question.marks;
      });
      
      setSubjects(Object.values(subjectMap));
    } catch (error) {
      console.error('Error fetching subjects:', error);
      setError(error.message || 'Failed to fetch subjects');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <ThemeProvider theme={blackLavenderTheme}>
        <CssBaseline />
        <Box sx={{
          minHeight: '100vh',
          background: 'linear-gradient(135deg, #0a0a0a 0%, #1a1a2e 25%, #16213e 50%, #0f0f23 75%, #000000 100%)',
          padding: '40px 20px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}>
          <Container maxWidth="sm">
            <Box sx={{ 
              textAlign: 'center',
              background: 'linear-gradient(135deg, rgba(147, 112, 219, 0.05) 0%, rgba(75, 0, 130, 0.05) 100%)',
              borderRadius: '20px',
              border: '2px solid rgba(147, 112, 219, 0.2)',
              boxShadow: '0 20px 40px rgba(147, 112, 219, 0.2)',
              padding: '60px 40px',
              backdropFilter: 'blur(20px)'
            }}>
              <Box sx={{
                width: '80px',
                height: '80px',
                borderRadius: '50%',
                background: 'linear-gradient(135deg, #9370db 0%, #8a2be2 100%)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 30px auto',
                animation: 'pulse 2s infinite',
                '@keyframes pulse': {
                  '0%': { transform: 'scale(1)', boxShadow: '0 0 0 0 rgba(147, 112, 219, 0.7)' },
                  '70%': { transform: 'scale(1.05)', boxShadow: '0 0 0 10px rgba(147, 112, 219, 0)' },
                  '100%': { transform: 'scale(1)', boxShadow: '0 0 0 0 rgba(147, 112, 219, 0)' }
                }
              }}>
                <Quiz sx={{ color: 'white', fontSize: 40 }} />
              </Box>
              
              <Typography variant="h4" sx={{ 
                color: '#dda0dd',
                fontWeight: '700',
                mb: 2,
                background: 'linear-gradient(135deg, #dda0dd 0%, #9370db 100%)',
                backgroundClip: 'text',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent'
              }}>
                Loading Exams...
              </Typography>
              <Typography variant="body1" sx={{ 
                color: '#c8c8c8',
                fontSize: '16px'
              }}>
                Preparing your personalized exam experience ✨
              </Typography>
            </Box>
          </Container>
        </Box>
      </ThemeProvider>
    );
  }

  if (error) {
    return (
      <ThemeProvider theme={blackLavenderTheme}>
        <CssBaseline />
        <Box sx={{
          minHeight: '100vh',
          background: 'linear-gradient(135deg, #0a0a0a 0%, #1a1a2e 25%, #16213e 50%, #0f0f23 75%, #000000 100%)',
          padding: '40px 20px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center'
        }}>
          <Container maxWidth="sm">
            <Alert 
              severity="error" 
              sx={{ 
                borderRadius: '15px',
                background: 'linear-gradient(135deg, rgba(220, 20, 60, 0.1) 0%, rgba(139, 0, 0, 0.1) 100%)',
                border: '2px solid rgba(220, 20, 60, 0.3)',
                boxShadow: '0 20px 40px rgba(220, 20, 60, 0.2)',
                backdropFilter: 'blur(20px)',
                color: '#f08080',
                '& .MuiAlert-icon': {
                  color: '#dc143c'
                }
              }}
            >
              <Typography variant="h6" sx={{ fontWeight: 600, mb: 1, color: '#f08080' }}>
                Oops! Something went wrong
              </Typography>
              <Typography variant="body2" sx={{ mb: 2, color: '#ddd' }}>
                {error}
              </Typography>
              <Button 
                variant="outlined" 
                onClick={() => {
                  setLoading(true);
                  setError('');
                  fetchSubjects();
                }}
                sx={{
                  borderColor: '#dc143c',
                  color: '#dc143c',
                  '&:hover': {
                    borderColor: '#f08080',
                    background: 'rgba(220, 20, 60, 0.1)'
                  }
                }}
              >
                Retry
              </Button>
            </Alert>
          </Container>
        </Box>
      </ThemeProvider>
    );
  }

  return (
    <ThemeProvider theme={blackLavenderTheme}>
      <CssBaseline />
      <Box sx={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #0a0a0a 0%, #1a1a2e 25%, #16213e 50%, #0f0f23 75%, #000000 100%)',
        padding: '40px 20px'
      }}>
        <Container maxWidth="lg">
          
          {/* Header Section */}
          <Fade in timeout={800}>
            <Paper 
              elevation={0}
              sx={{ 
                p: { xs: 3, md: 4 }, 
                mb: 4, 
                borderRadius: '20px',
                background: 'linear-gradient(135deg, rgba(147, 112, 219, 0.08) 0%, rgba(75, 0, 130, 0.08) 100%)',
                backdropFilter: 'blur(30px)',
                border: '2px solid rgba(147, 112, 219, 0.2)',
                boxShadow: '0 20px 40px rgba(147, 112, 219, 0.2)',
                position: 'relative',
                overflow: 'hidden',
                '&::before': {
                  content: '""',
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  right: 0,
                  height: '4px',
                  background: 'linear-gradient(90deg, #9370db, #8a2be2, #dda0dd, #9932cc)',
                  backgroundSize: '400% 100%',
                  animation: 'shimmer 3s infinite linear',
                  '@keyframes shimmer': {
                    '0%': { backgroundPosition: '0% 0%' },
                    '100%': { backgroundPosition: '400% 0%' }
                  }
                }
              }}
            >
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 3 }}>
                <Box
                  sx={{
                    width: { xs: 60, md: 80 },
                    height: { xs: 60, md: 80 },
                    borderRadius: '50%',
                    background: 'linear-gradient(135deg, #9370db 0%, #8a2be2 100%)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    boxShadow: '0 15px 35px rgba(147, 112, 219, 0.4), inset 0 2px 0 rgba(255, 255, 255, 0.2)',
                    transition: 'all 0.4s ease',
                    '&:hover': {
                      transform: 'rotate(360deg) scale(1.1)',
                      boxShadow: '0 20px 40px rgba(147, 112, 219, 0.6)'
                    }
                  }}
                >
                  <Quiz sx={{ color: 'white', fontSize: { xs: 28, md: 40 } }} />
                </Box>
                
                <Box>
                  <Typography 
                    variant="h3" 
                    sx={{ 
                      fontWeight: 800,
                      background: 'linear-gradient(135deg, #dda0dd 0%, #9370db 50%, #8a2be2 100%)',
                      backgroundClip: 'text',
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                      mb: 1,
                      fontSize: { xs: '2rem', md: '3rem' }
                    }}
                  >
                    📚 Available Exams
                  </Typography>
                  <Typography variant="h6" sx={{ 
                    color: '#c8c8c8', 
                    fontWeight: 500,
                    display: 'flex',
                    alignItems: 'center',
                    gap: 1
                  }}>
                    Choose your challenge • {subjects.length} subjects ready
                    <Box sx={{ 
                      animation: 'sparkle 2s infinite',
                      '@keyframes sparkle': {
                        '0%, 100%': { opacity: 0.5, transform: 'scale(1)' },
                        '50%': { opacity: 1, transform: 'scale(1.2)' }
                      }
                    }}>
                      ✨
                    </Box>
                  </Typography>
                </Box>
              </Box>
            </Paper>
          </Fade>
          
          {subjects.length === 0 ? (
            <Fade in timeout={1000}>
              <Alert 
                severity="info" 
                sx={{ 
                  borderRadius: '15px',
                  background: 'linear-gradient(135deg, rgba(33, 150, 243, 0.1) 0%, rgba(33, 150, 243, 0.05) 100%)',
                  border: '2px solid rgba(33, 150, 243, 0.3)',
                  boxShadow: '0 15px 35px rgba(33, 150, 243, 0.2)',
                  backdropFilter: 'blur(20px)',
                  color: '#87ceeb'
                }}
              >
                <Typography variant="h6" sx={{ fontWeight: 600, mb: 1 }}>
                  🎯 No Exams Available
                </Typography>
                <Typography variant="body1">
                  Please check back later for new exam opportunities.
                </Typography>
              </Alert>
            </Fade>
          ) : (
            <Grid container spacing={3}>
              {subjects.map((subject, index) => {
                const theme = getSubjectTheme(index);
                
                return (
                  <Fade in timeout={1000 + index * 200} key={subject.name}>
                    <Grid item xs={12} sm={6} lg={4}>
                      <Card 
                        elevation={0}
                        sx={{
                          borderRadius: '20px',
                          background: 'linear-gradient(135deg, rgba(25, 25, 45, 0.9) 0%, rgba(15, 15, 35, 0.9) 100%)',
                          backdropFilter: 'blur(30px)',
                          border: `2px solid ${theme.light.replace('0.1', '0.3')}`,
                          boxShadow: `0 15px 35px ${theme.shadow.replace('0.4', '0.2')}`,
                          transition: 'all 0.5s cubic-bezier(0.4, 0, 0.2, 1)',
                          cursor: 'pointer',
                          position: 'relative',
                          overflow: 'hidden',
                          '&::before': {
                            content: '""',
                            position: 'absolute',
                            top: 0,
                            left: 0,
                            right: 0,
                            height: '4px',
                            background: theme.gradient,
                            transform: 'scaleX(0)',
                            transformOrigin: 'left',
                            transition: 'transform 0.4s ease'
                          },
                          '&:hover': {
                            transform: 'translateY(-15px) scale(1.03)',
                            boxShadow: `0 25px 50px ${theme.shadow}, 0 0 0 2px ${theme.primary}`,
                            border: `2px solid ${theme.primary}`,
                            '&::before': {
                              transform: 'scaleX(1)'
                            }
                          }
                        }}
                      >
                        <CardContent sx={{ p: 3 }}>
                          
                          {/* Subject Header */}
                          <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
                            <Box
                              sx={{
                                width: 60,
                                height: 60,
                                borderRadius: '15px',
                                background: theme.gradient,
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                mr: 2,
                                boxShadow: `0 10px 25px ${theme.shadow}`,
                                transition: 'all 0.4s ease',
                                '&:hover': {
                                  transform: 'rotate(-10deg) scale(1.1)',
                                  boxShadow: `0 15px 35px ${theme.shadow.replace('0.4', '0.6')}`
                                }
                              }}
                            >
                              <School sx={{ color: 'white', fontSize: 28 }} />
                            </Box>
                            
                            <Box>
                              <Typography 
                                variant="h5" 
                                sx={{ 
                                  fontWeight: 700,
                                  color: '#dda0dd',
                                  mb: 0.5
                                }}
                              >
                                {subject.name}
                              </Typography>
                              <Typography 
                                variant="caption" 
                                sx={{ 
                                  color: theme.accent,
                                  fontWeight: 600,
                                  textTransform: 'uppercase',
                                  letterSpacing: '1px',
                                  fontSize: '0.75rem'
                                }}
                              >
                                {theme.name}
                              </Typography>
                            </Box>
                          </Box>
                          
                          {/* Stats Section */}
                          <Box sx={{ mb: 3, display: 'flex', flexDirection: 'column', gap: 1.5 }}>
                            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                              <Chip 
                                icon={<Assignment sx={{ fontSize: '16px !important' }} />}
                                label={`${subject.questions.length} Questions`}
                                size="small"
                                sx={{
                                  borderRadius: '12px',
                                  background: theme.light,
                                  color: theme.primary,
                                  fontWeight: 600,
                                  border: `1px solid ${theme.primary}`,
                                  '&:hover': {
                                    transform: 'scale(1.05)',
                                    background: theme.light.replace('0.1', '0.2')
                                  }
                                }}
                              />
                              
                              <Chip 
                                icon={<Grade sx={{ fontSize: '16px !important' }} />}
                                label={`${subject.totalMarks} Marks`}
                                size="small"
                                sx={{
                                  borderRadius: '12px',
                                  background: theme.gradient,
                                  color: 'white',
                                  fontWeight: 600,
                                  boxShadow: `0 4px 12px ${theme.shadow.replace('0.4', '0.3')}`,
                                  '&:hover': {
                                    transform: 'scale(1.05)'
                                  }
                                }}
                              />
                            </Box>
                            
                            <Chip 
                              icon={<Schedule sx={{ fontSize: '16px !important' }} />}
                              label="⏰ 60 minutes"
                              size="small"
                              sx={{
                                borderRadius: '12px',
                                background: 'rgba(221, 160, 221, 0.1)',
                                color: '#dda0dd',
                                fontWeight: 600,
                                border: '1px solid rgba(221, 160, 221, 0.3)',
                                alignSelf: 'flex-start',
                                '&:hover': {
                                  transform: 'scale(1.05)',
                                  background: 'rgba(221, 160, 221, 0.2)'
                                }
                              }}
                            />
                          </Box>
                          
                          {/* Start Button */}
                          <Button
                            variant="contained"
                            fullWidth
                            onClick={() => onStartExam(subject.name)}
                            startIcon={<PlayArrow sx={{ fontSize: '20px !important' }} />}
                            sx={{
                              borderRadius: '15px',
                              py: 1.5,
                              fontSize: '1.1rem',
                              fontWeight: 700,
                              textTransform: 'none',
                              background: theme.gradient,
                              boxShadow: `0 8px 25px ${theme.shadow}`,
                              position: 'relative',
                              overflow: 'hidden',
                              '&::before': {
                                content: '""',
                                position: 'absolute',
                                top: 0,
                                left: '-100%',
                                width: '100%',
                                height: '100%',
                                background: 'linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.3), transparent)',
                                transition: 'left 0.6s ease'
                              },
                              '&:hover': {
                                transform: 'translateY(-3px)',
                                boxShadow: `0 15px 40px ${theme.shadow.replace('0.4', '0.6')}`,
                                '&::before': {
                                  left: '100%'
                                }
                              },
                              '&:active': {
                                transform: 'translateY(-1px)'
                              }
                            }}
                          >
                            🚀 Start Exam
                          </Button>
                          
                        </CardContent>
                      </Card>
                    </Grid>
                  </Fade>
                );
              })}
            </Grid>
          )}
        </Container>
      </Box>
    </ThemeProvider>
  );
};

export default ExamDashboard;
