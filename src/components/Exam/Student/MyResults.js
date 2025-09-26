import React, { useState, useEffect } from 'react';
import {
  Paper,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Alert,
  Chip,
  Box,
  Card,
  CardContent,
  Grid,
  Container,
  LinearProgress,
  Divider,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Button,
  ThemeProvider,
  createTheme,
  CssBaseline,
} from '@mui/material';
import { 
  CheckCircle, 
  Cancel, 
  TrendingUp, 
  Assessment,
  School,
  Grade,
  Analytics,
  FilterList,
  Refresh
} from '@mui/icons-material';
import { answerAPI } from '../../../services/api';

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
      paper: 'rgba(25, 25, 45, 0.9)'
    },
    text: {
      primary: '#e6e6fa',
      secondary: '#d8bfd8'
    },
    success: {
      main: '#32cd32',
      light: '#90ee90'
    },
    warning: {
      main: '#ffa500',
      light: '#ffb74d'
    },
    error: {
      main: '#dc143c',
      light: '#f08080'
    },
    divider: 'rgba(147, 112, 219, 0.3)'
  },
  typography: {
    fontFamily: '"Segoe UI", Tahoma, Geneva, Verdana, sans-serif'
  }
});

const MyResults = () => {
  const [answers, setAnswers] = useState([]);
  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [filterSubject, setFilterSubject] = useState('all');
  const [sortBy, setSortBy] = useState('recent');

  useEffect(() => {
    fetchResults();
  }, []);

  const fetchResults = async () => {
    try {
      const [answersResponse, summaryResponse] = await Promise.all([
        answerAPI.getMyAnswers(),
        answerAPI.getResults(),
      ]);
      
      setAnswers(answersResponse.data);
      setSummary(summaryResponse.data[0]);
    } catch (error) {
      setError('Failed to fetch results');
    } finally {
      setLoading(false);
    }
  };

  const getMenuProps = (maxHeight = 250) => ({
    PaperProps: {
      style: {
        maxHeight: maxHeight,
        overflowY: 'auto',
        width: 'auto',
        minWidth: 200,
        marginTop: 8,
        zIndex: 9999,
        borderRadius: 12,
        background: 'linear-gradient(135deg, rgba(25, 25, 45, 0.95) 0%, rgba(15, 15, 35, 0.95) 100%)',
        backdropFilter: 'blur(20px)',
        border: '2px solid rgba(147, 112, 219, 0.3)',
        boxShadow: '0 20px 40px rgba(147, 112, 219, 0.3)',
      },
    },
    anchorOrigin: {
      vertical: 'bottom',
      horizontal: 'left',
    },
    transformOrigin: {
      vertical: 'top',
      horizontal: 'left',
    },
  });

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
          <Paper elevation={0} sx={{ 
            p: 6, 
            textAlign: 'center', 
            borderRadius: '20px',
            background: 'linear-gradient(135deg, rgba(147, 112, 219, 0.05) 0%, rgba(75, 0, 130, 0.05) 100%)',
            backdropFilter: 'blur(30px)',
            border: '2px solid rgba(147, 112, 219, 0.2)',
            boxShadow: '0 20px 40px rgba(147, 112, 219, 0.2)'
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
              <Assessment sx={{ fontSize: 40, color: 'white' }} />
            </Box>
            <Typography variant="h4" sx={{ mb: 2, fontWeight: 700, color: '#dda0dd' }}>
              📊 Loading Results...
            </Typography>
            <LinearProgress 
              sx={{ 
                width: 300, 
                height: 8, 
                borderRadius: 4,
                background: 'rgba(147, 112, 219, 0.2)',
                '& .MuiLinearProgress-bar': {
                  background: 'linear-gradient(90deg, #9370db 0%, #8a2be2 100%)'
                }
              }} 
            />
          </Paper>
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
                color: '#f08080'
              }}
            >
              <Typography variant="h6" sx={{ fontWeight: 600, mb: 1 }}>
                ❌ Error Loading Results
              </Typography>
              <Typography variant="body2">
                {error}
              </Typography>
            </Alert>
          </Container>
        </Box>
      </ThemeProvider>
    );
  }

  const percentage = summary ? ((summary.correctAnswers / summary.totalQuestions) * 100).toFixed(1) : 0;
  
  const getGradeLevel = () => {
    if (percentage >= 90) return { 
      grade: 'A+', 
      color: 'success', 
      description: 'Excellent',
      bgGradient: 'linear-gradient(135deg, #32cd32 0%, #90ee90 100%)'
    };
    if (percentage >= 80) return { 
      grade: 'A', 
      color: 'success', 
      description: 'Very Good',
      bgGradient: 'linear-gradient(135deg, #9370db 0%, #8a2be2 100%)'
    };
    if (percentage >= 70) return { 
      grade: 'B', 
      color: 'info', 
      description: 'Good',
      bgGradient: 'linear-gradient(135deg, #ffa500 0%, #ffb74d 100%)'
    };
    if (percentage >= 60) return { 
      grade: 'C', 
      color: 'warning', 
      description: 'Satisfactory',
      bgGradient: 'linear-gradient(135deg, #ff8c00 0%, #ffa500 100%)'
    };
    return { 
      grade: 'D', 
      color: 'error', 
      description: 'Needs Improvement',
      bgGradient: 'linear-gradient(135deg, #dc143c 0%, #b71c1c 100%)'
    };
  };

  const gradeInfo = getGradeLevel();

  // Group answers by subject
  const groupedAnswers = answers.reduce((acc, answer) => {
    const subject = answer.question.subject;
    if (!acc[subject]) {
      acc[subject] = [];
    }
    acc[subject].push(answer);
    return acc;
  }, {});

  const subjects = ['all', ...Object.keys(groupedAnswers)];

  const getFilteredAnswers = () => {
    let filtered = filterSubject === 'all' ? groupedAnswers : { [filterSubject]: groupedAnswers[filterSubject] };
    return filtered;
  };

  const filteredData = getFilteredAnswers();

  return (
    <ThemeProvider theme={blackLavenderTheme}>
      <CssBaseline />
      <Box sx={{ 
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #0a0a0a 0%, #1a1a2e 25%, #16213e 50%, #0f0f23 75%, #000000 100%)',
        paddingBottom: '50px'
      }}>
        
        <Container maxWidth="lg" sx={{ py: 4 }}>
          
          {/* Header Section */}
          <Paper elevation={0} sx={{ 
            p: 4, 
            mb: 4, 
            borderRadius: '20px',
            background: 'linear-gradient(135deg, rgba(25, 25, 45, 0.9) 0%, rgba(15, 15, 35, 0.9) 100%)',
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
          }}>
            <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
              <Box
                sx={{
                  width: 70,
                  height: 70,
                  borderRadius: '50%',
                  background: 'linear-gradient(135deg, #9370db 0%, #8a2be2 100%)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  mr: 3,
                  boxShadow: '0 15px 35px rgba(147, 112, 219, 0.4)'
                }}
              >
                <Analytics sx={{ fontSize: 36, color: 'white' }} />
              </Box>
              <Box>
                <Typography variant="h3" sx={{ 
                  fontWeight: 800, 
                  mb: 1,
                  background: 'linear-gradient(135deg, #dda0dd 0%, #9370db 100%)',
                  backgroundClip: 'text',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent'
                }}>
                  📊 Exam Results Dashboard
                </Typography>
                <Typography variant="h6" sx={{ color: '#c8c8c8' }}>
                  Comprehensive performance analysis and detailed breakdown ✨
                </Typography>
              </Box>
            </Box>
            
            {summary && (
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, flexWrap: 'wrap' }}>
                <Chip 
                  label={`🏆 Overall Grade: ${gradeInfo.grade}`}
                  sx={{
                    background: gradeInfo.bgGradient,
                    color: 'white',
                    fontWeight: 700,
                    fontSize: '1.2rem',
                    padding: '8px 16px',
                    height: 'auto',
                    boxShadow: '0 8px 20px rgba(0, 0, 0, 0.3)'
                  }}
                />
                <Chip 
                  label={`${percentage}% (${gradeInfo.description})`}
                  sx={{
                    background: 'rgba(147, 112, 219, 0.15)',
                    color: '#dda0dd',
                    fontWeight: 600,
                    fontSize: '1.1rem',
                    border: '2px solid rgba(147, 112, 219, 0.3)',
                    padding: '4px 12px',
                    height: 'auto',
                    backdropFilter: 'blur(10px)'
                  }}
                />
              </Box>
            )}
          </Paper>

          {/* Filter Controls */}
          <Paper elevation={0} sx={{ 
            p: 3, 
            mb: 4, 
            borderRadius: '15px',
            background: 'linear-gradient(135deg, rgba(147, 112, 219, 0.05) 0%, rgba(75, 0, 130, 0.05) 100%)',
            backdropFilter: 'blur(20px)',
            border: '2px solid rgba(147, 112, 219, 0.2)',
            boxShadow: '0 15px 35px rgba(0, 0, 0, 0.2)'
          }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 3, flexWrap: 'wrap' }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                <FilterList sx={{ color: '#9370db', fontSize: 28 }} />
                <Typography variant="h6" sx={{ fontWeight: 600, color: '#dda0dd' }}>
                  🔍 Filter & Sort Results
                </Typography>
              </Box>
              
              <FormControl variant="outlined" size="small" sx={{ minWidth: 220 }}>
                <InputLabel sx={{ color: '#c8c8c8' }}>Filter by Subject</InputLabel>
                <Select
                  value={filterSubject}
                  onChange={(e) => setFilterSubject(e.target.value)}
                  label="Filter by Subject"
                  MenuProps={getMenuProps(280)}
                  sx={{
                    background: 'rgba(25, 25, 45, 0.6)',
                    borderRadius: '10px',
                    '& .MuiOutlinedInput-notchedOutline': {
                      borderColor: 'rgba(147, 112, 219, 0.5)',
                      borderWidth: '2px'
                    },
                    '&:hover .MuiOutlinedInput-notchedOutline': {
                      borderColor: '#dda0dd'
                    },
                    '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                      borderColor: '#9370db'
                    }
                  }}
                >
                  <MenuItem value="all">📊 All Subjects</MenuItem>
                  {Object.keys(groupedAnswers).map((subject) => (
                    <MenuItem key={subject} value={subject}>
                      📚 {subject}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>

              <FormControl variant="outlined" size="small" sx={{ minWidth: 180 }}>
                <InputLabel sx={{ color: '#c8c8c8' }}>Sort by</InputLabel>
                <Select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  label="Sort by"
                  MenuProps={getMenuProps(220)}
                  sx={{
                    background: 'rgba(25, 25, 45, 0.6)',
                    borderRadius: '10px',
                    '& .MuiOutlinedInput-notchedOutline': {
                      borderColor: 'rgba(147, 112, 219, 0.5)',
                      borderWidth: '2px'
                    },
                    '&:hover .MuiOutlinedInput-notchedOutline': {
                      borderColor: '#dda0dd'
                    },
                    '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                      borderColor: '#9370db'
                    }
                  }}
                >
                  <MenuItem value="recent">📅 Most Recent</MenuItem>
                  <MenuItem value="score">📈 Highest Score</MenuItem>
                  <MenuItem value="subject">🔤 Subject Name</MenuItem>
                </Select>
              </FormControl>

              <Button
                variant="contained"
                startIcon={<Refresh />}
                onClick={fetchResults}
                sx={{ 
                  borderRadius: '12px',
                  background: 'linear-gradient(135deg, #9370db 0%, #8a2be2 100%)',
                  padding: '10px 20px',
                  fontWeight: 600,
                  boxShadow: '0 8px 20px rgba(147, 112, 219, 0.4)',
                  '&:hover': {
                    background: 'linear-gradient(135deg, #8a2be2 0%, #663399 100%)',
                    boxShadow: '0 12px 30px rgba(147, 112, 219, 0.6)',
                    transform: 'translateY(-2px)'
                  }
                }}
              >
                Refresh
              </Button>
            </Box>
          </Paper>

          {/* Summary Statistics */}
          {summary && (
            <Grid container spacing={3} sx={{ mb: 4 }}>
              <Grid item xs={12} sm={6} md={3}>
                <Card elevation={0} sx={{ 
                  height: '100%', 
                  borderRadius: '20px',
                  background: 'linear-gradient(135deg, #9370db 0%, #8a2be2 100%)',
                  color: 'white',
                  border: '2px solid rgba(147, 112, 219, 0.3)',
                  boxShadow: '0 15px 35px rgba(147, 112, 219, 0.4)',
                  transition: 'all 0.3s ease',
                  '&:hover': {
                    transform: 'translateY(-5px)',
                    boxShadow: '0 20px 40px rgba(147, 112, 219, 0.6)'
                  }
                }}>
                  <CardContent sx={{ textAlign: 'center', p: 4 }}>
                    <TrendingUp sx={{ fontSize: 56, mb: 2 }} />
                    <Typography variant="h2" sx={{ fontWeight: 800, mb: 1 }}>
                      {percentage}%
                    </Typography>
                    <Typography variant="h6" sx={{ opacity: 0.9, fontWeight: 500 }}>
                      Overall Score
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
              
              <Grid item xs={12} sm={6} md={3}>
                <Card elevation={0} sx={{ 
                  height: '100%', 
                  borderRadius: '20px',
                  background: 'linear-gradient(135deg, #32cd32 0%, #90ee90 100%)',
                  color: 'white',
                  boxShadow: '0 15px 35px rgba(50, 205, 50, 0.4)',
                  transition: 'all 0.3s ease',
                  '&:hover': {
                    transform: 'translateY(-5px)',
                    boxShadow: '0 20px 40px rgba(50, 205, 50, 0.6)'
                  }
                }}>
                  <CardContent sx={{ textAlign: 'center', p: 4 }}>
                    <CheckCircle sx={{ fontSize: 56, mb: 2 }} />
                    <Typography variant="h2" sx={{ fontWeight: 800, mb: 1 }}>
                      {summary.correctAnswers}
                    </Typography>
                    <Typography variant="h6" sx={{ opacity: 0.9, fontWeight: 500 }}>
                      Correct Answers
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
              
              <Grid item xs={12} sm={6} md={3}>
                <Card elevation={0} sx={{ 
                  height: '100%', 
                  borderRadius: '20px',
                  background: 'linear-gradient(135deg, #dc143c 0%, #b71c1c 100%)',
                  color: 'white',
                  boxShadow: '0 15px 35px rgba(220, 20, 60, 0.4)',
                  transition: 'all 0.3s ease',
                  '&:hover': {
                    transform: 'translateY(-5px)',
                    boxShadow: '0 20px 40px rgba(220, 20, 60, 0.6)'
                  }
                }}>
                  <CardContent sx={{ textAlign: 'center', p: 4 }}>
                    <Cancel sx={{ fontSize: 56, mb: 2 }} />
                    <Typography variant="h2" sx={{ fontWeight: 800, mb: 1 }}>
                      {summary.totalQuestions - summary.correctAnswers}
                    </Typography>
                    <Typography variant="h6" sx={{ opacity: 0.9, fontWeight: 500 }}>
                      Incorrect Answers
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
              
              <Grid item xs={12} sm={6} md={3}>
                <Card elevation={0} sx={{ 
                  height: '100%', 
                  borderRadius: '20px',
                  background: 'linear-gradient(135deg, #ffa500 0%, #ffb74d 100%)',
                  color: 'white',
                  boxShadow: '0 15px 35px rgba(255, 165, 0, 0.4)',
                  transition: 'all 0.3s ease',
                  '&:hover': {
                    transform: 'translateY(-5px)',
                    boxShadow: '0 20px 40px rgba(255, 165, 0, 0.6)'
                  }
                }}>
                  <CardContent sx={{ textAlign: 'center', p: 4 }}>
                    <Grade sx={{ fontSize: 56, mb: 2 }} />
                    <Typography variant="h2" sx={{ fontWeight: 800, mb: 1 }}>
                      {summary.totalMarks}
                    </Typography>
                    <Typography variant="h6" sx={{ opacity: 0.9, fontWeight: 500 }}>
                      Total Marks
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
            </Grid>
          )}

          {/* Detailed Results Section */}
          <Paper elevation={0} sx={{ 
            borderRadius: '20px', 
            background: 'linear-gradient(135deg, rgba(25, 25, 45, 0.9) 0%, rgba(15, 15, 35, 0.9) 100%)',
            backdropFilter: 'blur(30px)',
            border: '2px solid rgba(147, 112, 219, 0.2)',
            boxShadow: '0 20px 40px rgba(0, 0, 0, 0.3)',
            mb: 4
          }}>
            <Box sx={{ 
              p: 4, 
              background: 'linear-gradient(135deg, rgba(147, 112, 219, 0.1) 0%, rgba(75, 0, 130, 0.1) 100%)',
              borderRadius: '20px 20px 0 0',
              borderBottom: '2px solid rgba(147, 112, 219, 0.2)'
            }}>
              <Typography variant="h4" sx={{ 
                fontWeight: 700, 
                display: 'flex', 
                alignItems: 'center', 
                gap: 2,
                color: '#dda0dd'
              }}>
                <School sx={{ fontSize: 40 }} />
                📚 Detailed Results by Subject
              </Typography>
            </Box>
            
            <Box sx={{ p: 4 }}>
              {Object.keys(filteredData).length === 0 ? (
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
                    📋 No Results Available
                  </Typography>
                  <Typography variant="body1">
                    No exam results available for the selected filters. Complete an exam to view your performance analysis here.
                  </Typography>
                </Alert>
              ) : (
                <Box>
                  {Object.entries(filteredData).map(([subject, subjectAnswers], index) => {
                    const correctCount = subjectAnswers.filter(a => a.isCorrect).length;
                    const subjectPercentage = ((correctCount / subjectAnswers.length) * 100).toFixed(1);
                    const getSubjectColor = () => {
                      if (subjectPercentage >= 80) return { 
                        color: 'success', 
                        gradient: 'linear-gradient(135deg, #32cd32 0%, #90ee90 100%)',
                        light: 'rgba(50, 205, 50, 0.1)'
                      };
                      if (subjectPercentage >= 60) return { 
                        color: 'warning', 
                        gradient: 'linear-gradient(135deg, #ffa500 0%, #ffb74d 100%)',
                        light: 'rgba(255, 165, 0, 0.1)'
                      };
                      return { 
                        color: 'error', 
                        gradient: 'linear-gradient(135deg, #dc143c 0%, #b71c1c 100%)',
                        light: 'rgba(220, 20, 60, 0.1)'
                      };
                    };
                    const subjectInfo = getSubjectColor();
                    
                    return (
                      <Box key={subject} sx={{ mb: 5 }}>
                        {/* Subject Header */}
                        <Box sx={{ 
                          display: 'flex', 
                          alignItems: 'center', 
                          justifyContent: 'space-between', 
                          mb: 3,
                          p: 3,
                          borderRadius: '15px',
                          background: subjectInfo.gradient,
                          color: 'white',
                          boxShadow: '0 10px 25px rgba(0, 0, 0, 0.3)'
                        }}>
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                            <School sx={{ fontSize: 32 }} />
                            <Typography variant="h5" sx={{ fontWeight: 700 }}>
                              📖 {subject}
                            </Typography>
                          </Box>
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                            <Chip 
                              label={`${correctCount}/${subjectAnswers.length}`}
                              sx={{
                                backgroundColor: 'rgba(255,255,255,0.2)',
                                color: 'white',
                                fontWeight: 700,
                                fontSize: '1rem'
                              }}
                            />
                            <Chip 
                              label={`${subjectPercentage}%`}
                              sx={{
                                backgroundColor: 'white',
                                color: subjectInfo.color === 'success' ? '#32cd32' : 
                                      subjectInfo.color === 'warning' ? '#ffa500' : '#dc143c',
                                fontWeight: 800,
                                fontSize: '1rem'
                              }}
                            />
                          </Box>
                        </Box>
                        
                        {/* Progress Bar */}
                        <Box sx={{ mb: 3 }}>
                          <LinearProgress
                            variant="determinate"
                            value={parseFloat(subjectPercentage)}
                            sx={{ 
                              height: 12, 
                              borderRadius: 6,
                              backgroundColor: 'rgba(147, 112, 219, 0.2)',
                              '& .MuiLinearProgress-bar': {
                                background: subjectInfo.gradient,
                                borderRadius: 6,
                                boxShadow: '0 0 10px rgba(0, 0, 0, 0.3)'
                              }
                            }}
                          />
                        </Box>
                        
                        {/* Questions Table */}
                        <TableContainer 
                          component={Paper} 
                          elevation={0}
                          sx={{ 
                            borderRadius: '15px',
                            background: 'linear-gradient(135deg, rgba(147, 112, 219, 0.03) 0%, rgba(75, 0, 130, 0.03) 100%)',
                            border: '2px solid rgba(147, 112, 219, 0.1)',
                            backdropFilter: 'blur(20px)'
                          }}
                        >
                          <Table>
                            <TableHead>
                              <TableRow sx={{ 
                                background: 'linear-gradient(135deg, rgba(147, 112, 219, 0.1) 0%, rgba(75, 0, 130, 0.1) 100%)'
                              }}>
                                <TableCell sx={{ 
                                  fontWeight: 700, 
                                  fontSize: '1.1rem',
                                  color: '#dda0dd',
                                  borderBottom: '2px solid rgba(147, 112, 219, 0.3)'
                                }}>
                                  📝 Question
                                </TableCell>
                                <TableCell align="center" sx={{ 
                                  fontWeight: 700, 
                                  fontSize: '1.1rem',
                                  color: '#dda0dd',
                                  borderBottom: '2px solid rgba(147, 112, 219, 0.3)'
                                }}>
                                  ✅ Status
                                </TableCell>
                                <TableCell align="center" sx={{ 
                                  fontWeight: 700, 
                                  fontSize: '1.1rem',
                                  color: '#dda0dd',
                                  borderBottom: '2px solid rgba(147, 112, 219, 0.3)'
                                }}>
                                  🎯 Marks Obtained
                                </TableCell>
                                <TableCell align="center" sx={{ 
                                  fontWeight: 700, 
                                  fontSize: '1.1rem',
                                  color: '#dda0dd',
                                  borderBottom: '2px solid rgba(147, 112, 219, 0.3)'
                                }}>
                                  📊 Total Marks
                                </TableCell>
                              </TableRow>
                            </TableHead>
                            <TableBody>
                              {subjectAnswers.map((answer, qIndex) => (
                                <TableRow 
                                  key={answer._id}
                                  sx={{ 
                                    '&:hover': { 
                                      bgcolor: 'rgba(147, 112, 219, 0.05)',
                                      transform: 'scale(1.01)',
                                      transition: 'all 0.2s ease'
                                    },
                                    '&:last-child td, &:last-child th': { border: 0 }
                                  }}
                                >
                                  <TableCell sx={{ py: 3 }}>
                                    <Box>
                                      <Typography variant="h6" sx={{ 
                                        fontWeight: 600, 
                                        mb: 1,
                                        color: '#dda0dd'
                                      }}>
                                        Question {qIndex + 1}: {answer.question.title}
                                      </Typography>
                                      <Typography variant="body2" sx={{ color: '#c8c8c8' }}>
                                        {answer.question.question.length > 100 
                                          ? `${answer.question.question.substring(0, 100)}...`
                                          : answer.question.question
                                        }
                                      </Typography>
                                    </Box>
                                  </TableCell>
                                  <TableCell align="center" sx={{ py: 3 }}>
                                    {answer.isCorrect ? (
                                      <Chip 
                                        icon={<CheckCircle />}
                                        label="✅ Correct" 
                                        sx={{
                                          background: 'linear-gradient(135deg, #32cd32 0%, #90ee90 100%)',
                                          color: 'white',
                                          fontWeight: 700,
                                          '& .MuiChip-icon': { color: 'white' },
                                          boxShadow: '0 4px 12px rgba(50, 205, 50, 0.3)'
                                        }}
                                        size="medium"
                                      />
                                    ) : (
                                      <Chip 
                                        icon={<Cancel />}
                                        label="❌ Incorrect" 
                                        sx={{
                                          background: 'linear-gradient(135deg, #dc143c 0%, #b71c1c 100%)',
                                          color: 'white',
                                          fontWeight: 700,
                                          '& .MuiChip-icon': { color: 'white' },
                                          boxShadow: '0 4px 12px rgba(220, 20, 60, 0.3)'
                                        }}
                                        size="medium"
                                      />
                                    )}
                                  </TableCell>
                                  <TableCell align="center" sx={{ py: 3 }}>
                                    <Typography 
                                      variant="h5"
                                      sx={{
                                        color: answer.isCorrect ? '#32cd32' : '#dc143c',
                                        fontWeight: 800
                                      }}
                                    >
                                      {answer.marksObtained}
                                    </Typography>
                                  </TableCell>
                                  <TableCell align="center" sx={{ py: 3 }}>
                                    <Typography variant="h5" sx={{ 
                                      fontWeight: 700, 
                                      color: '#dda0dd' 
                                    }}>
                                      {answer.question.marks}
                                    </Typography>
                                  </TableCell>
                                </TableRow>
                              ))}
                            </TableBody>
                          </Table>
                        </TableContainer>
                        
                        {index < Object.entries(filteredData).length - 1 && (
                          <Divider sx={{ 
                            mt: 5, 
                            height: 4, 
                            background: 'linear-gradient(90deg, #9370db, #8a2be2, #dda0dd)',
                            borderRadius: 2
                          }} />
                        )}
                      </Box>
                    );
                  })}
                </Box>
              )}
            </Box>
          </Paper>
        </Container>
      </Box>
    </ThemeProvider>
  );
};

export default MyResults;
