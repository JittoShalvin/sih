import React, { useState, useEffect, useCallback } from 'react';
import {
  Paper,
  Typography,
  RadioGroup,
  FormControlLabel,
  Radio,
  Button,
  Box,
  Alert,
  LinearProgress,
  Card,
  CardContent,
  Chip,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  CircularProgress,
  ThemeProvider,
  createTheme,
  CssBaseline,
} from '@mui/material';
import { 
  CheckCircle, 
  Cancel, 
  Timer, 
  Warning,
  AccessTime,
  Quiz,
  School
} from '@mui/icons-material';
import { questionAPI, answerAPI } from '../../../services/api';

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

const TakeExam = ({ subject, onExamComplete }) => {
  const [questions, setQuestions] = useState([]);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState({});
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [showConfirmDialog, setShowConfirmDialog] = useState(false);
  const [showTimeUpDialog, setShowTimeUpDialog] = useState(false);
  
  // Timer states
  const [timeLeft, setTimeLeft] = useState(60);
  const [isTimerActive, setIsTimerActive] = useState(false);
  const [timerInterval, setTimerInterval] = useState(null);

  useEffect(() => {
    fetchQuestions();
  }, [subject]);

  // Timer effect
  useEffect(() => {
    if (isTimerActive && timeLeft > 0) {
      const interval = setInterval(() => {
        setTimeLeft(prev => {
          if (prev <= 1) {
            handleTimeUp();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
      
      setTimerInterval(interval);
      
      return () => clearInterval(interval);
    } else {
      clearInterval(timerInterval);
    }
  }, [isTimerActive, timeLeft]);

  // Start timer when component mounts and questions are loaded
  useEffect(() => {
    if (questions.length > 0 && !isTimerActive) {
      startTimer();
    }
  }, [questions]);

  const fetchQuestions = async () => {
    try {
      const response = await questionAPI.getQuestionsBySubject(subject);
      setQuestions(response.data);
    } catch (error) {
      setError('Failed to fetch questions');
    } finally {
      setLoading(false);
    }
  };

  const startTimer = () => {
    setTimeLeft(60);
    setIsTimerActive(true);
  };

  const pauseTimer = () => {
    setIsTimerActive(false);
    clearInterval(timerInterval);
  };

  const handleTimeUp = () => {
    pauseTimer();
    setShowTimeUpDialog(true);
  };

  const handleTimeUpConfirm = () => {
    setShowTimeUpDialog(false);
    if (currentQuestion === questions.length - 1) {
      handleSubmit();
    } else {
      handleNext();
    }
  };

  const handleAnswerChange = (questionId, optionIndex) => {
    console.log('User freely selected option:', optionIndex, 'for question:', questionId);
    
    setAnswers({
      ...answers,
      [questionId]: parseInt(optionIndex),
    });
  };

  const handleNext = () => {
    pauseTimer();
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      startTimer();
    }
  };

  const handlePrevious = () => {
    pauseTimer();
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
      startTimer();
    }
  };

  const handleSubmit = async () => {
    pauseTimer();
    setSubmitting(true);
    setError('');

    try {
      const results = [];
      
      for (const question of questions) {
        const selectedOptionIndex = answers[question._id];
        if (selectedOptionIndex !== undefined) {
          const response = await answerAPI.submitAnswer({
            questionId: question._id,
            selectedOption: selectedOptionIndex,
          });
          results.push(response.data);
        }
      }
      
      onExamComplete(results);
    } catch (error) {
      setError(error.response?.data?.message || 'Failed to submit exam');
    } finally {
      setSubmitting(false);
      setShowConfirmDialog(false);
    }
  };

  const handleSubmitConfirm = () => {
    setShowConfirmDialog(false);
    handleSubmit();
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const getTimerColor = () => {
    if (timeLeft <= 10) return 'error';
    if (timeLeft <= 30) return 'warning';
    return 'success';
  };

  const getTimerProgress = () => {
    return (timeLeft / 60) * 100;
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
            
            <CircularProgress size={60} sx={{ mb: 3, color: '#dda0dd' }} />
            <Typography variant="h4" sx={{ 
              color: '#dda0dd',
              fontWeight: '700',
              mb: 2
            }}>
              Loading Exam...
            </Typography>
            <Typography variant="body1" sx={{ 
              color: '#c8c8c8',
              fontSize: '16px'
            }}>
              Please wait while we prepare your questions ⏳
            </Typography>
          </Box>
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
          <Alert 
            severity="error" 
            sx={{ 
              borderRadius: '15px',
              background: 'linear-gradient(135deg, rgba(220, 20, 60, 0.1) 0%, rgba(139, 0, 0, 0.1) 100%)',
              border: '2px solid rgba(220, 20, 60, 0.3)',
              boxShadow: '0 20px 40px rgba(220, 20, 60, 0.2)',
              backdropFilter: 'blur(20px)',
              color: '#f08080',
              maxWidth: '600px',
              '& .MuiAlert-icon': {
                color: '#dc143c'
              }
            }}
            action={
              <Button 
                color="inherit" 
                size="small" 
                onClick={fetchQuestions}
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
            }
          >
            <Typography variant="h6" sx={{ fontWeight: 600, mb: 1 }}>
              ❌ Error Loading Exam
            </Typography>
            <Typography variant="body2">
              {error}
            </Typography>
          </Alert>
        </Box>
      </ThemeProvider>
    );
  }

  if (questions.length === 0) {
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
          <Alert 
            severity="info" 
            sx={{ 
              borderRadius: '15px',
              background: 'linear-gradient(135deg, rgba(33, 150, 243, 0.1) 0%, rgba(33, 150, 243, 0.05) 100%)',
              border: '2px solid rgba(33, 150, 243, 0.3)',
              boxShadow: '0 15px 35px rgba(33, 150, 243, 0.2)',
              backdropFilter: 'blur(20px)',
              color: '#87ceeb',
              maxWidth: '600px'
            }}
          >
            <Typography variant="h6" sx={{ fontWeight: 600, mb: 1 }}>
              📚 No Questions Available
            </Typography>
            <Typography variant="body1">
              No questions are currently available for the {subject} subject.
            </Typography>
          </Alert>
        </Box>
      </ThemeProvider>
    );
  }

  const question = questions[currentQuestion];
  const progress = ((currentQuestion + 1) / questions.length) * 100;
  const answeredCount = Object.keys(answers).length;

  return (
    <ThemeProvider theme={blackLavenderTheme}>
      <CssBaseline />
      <Box sx={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #0a0a0a 0%, #1a1a2e 25%, #16213e 50%, #0f0f23 75%, #000000 100%)',
        padding: '30px 20px'
      }}>
        <Box sx={{ maxWidth: '1000px', margin: '0 auto' }}>
          <Paper 
            elevation={0}
            sx={{ 
              p: { xs: 3, md: 4 }, 
              borderRadius: '20px',
              background: 'linear-gradient(135deg, rgba(25, 25, 45, 0.95) 0%, rgba(15, 15, 35, 0.95) 100%)',
              backdropFilter: 'blur(30px)',
              border: '2px solid rgba(147, 112, 219, 0.2)',
              boxShadow: '0 20px 40px rgba(147, 112, 219, 0.2)'
            }}
          >
            {/* Header Section */}
            <Box sx={{ mb: 4 }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 3 }}>
                <Box
                  sx={{
                    width: 50,
                    height: 50,
                    borderRadius: '12px',
                    background: 'linear-gradient(135deg, #9370db 0%, #8a2be2 100%)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    boxShadow: '0 8px 20px rgba(147, 112, 219, 0.4)'
                  }}
                >
                  <School sx={{ color: 'white', fontSize: 28 }} />
                </Box>
                <Typography 
                  variant="h4" 
                  sx={{ 
                    fontWeight: 700,
                    background: 'linear-gradient(135deg, #dda0dd 0%, #9370db 100%)',
                    backgroundClip: 'text',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    fontSize: { xs: '1.8rem', md: '2.5rem' }
                  }}
                >
                  📝 {subject} Exam
                </Typography>
              </Box>
              
              {/* Progress and Timer Row */}
              <Box sx={{ 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'space-between',
                mb: 3,
                flexWrap: 'wrap',
                gap: 2
              }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, flexWrap: 'wrap' }}>
                  <Typography variant="h6" sx={{ fontWeight: 600, color: '#dda0dd' }}>
                    Question {currentQuestion + 1} of {questions.length}
                  </Typography>
                  <Chip 
                    label={`${answeredCount}/${questions.length} Answered`}
                    sx={{
                      background: answeredCount === questions.length 
                        ? 'linear-gradient(135deg, #32cd32 0%, #90ee90 100%)'
                        : 'linear-gradient(135deg, #9370db 0%, #8a2be2 100%)',
                      color: 'white',
                      fontWeight: 600,
                      boxShadow: '0 4px 12px rgba(147, 112, 219, 0.3)'
                    }}
                  />
                </Box>

                {/* Enhanced Timer Display */}
                <Box sx={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  gap: 2,
                  background: timeLeft <= 10 
                    ? 'linear-gradient(135deg, rgba(220, 20, 60, 0.15) 0%, rgba(139, 0, 0, 0.15) 100%)'
                    : timeLeft <= 30 
                    ? 'linear-gradient(135deg, rgba(255, 165, 0, 0.15) 0%, rgba(255, 183, 77, 0.15) 100%)'
                    : 'linear-gradient(135deg, rgba(50, 205, 50, 0.15) 0%, rgba(144, 238, 144, 0.15) 100%)',
                  padding: '12px 20px',
                  borderRadius: '15px',
                  border: `2px solid ${
                    timeLeft <= 10 ? '#dc143c' : timeLeft <= 30 ? '#ffa500' : '#32cd32'
                  }`,
                  backdropFilter: 'blur(10px)'
                }}>
                  <AccessTime 
                    color={getTimerColor()} 
                    sx={{ 
                      animation: timeLeft <= 10 ? 'pulse 1s infinite' : 'none',
                      fontSize: 28
                    }}
                  />
                  <Typography 
                    variant="h5" 
                    color={getTimerColor()}
                    sx={{ 
                      fontWeight: 700,
                      minWidth: '70px',
                      fontFamily: 'monospace'
                    }}
                  >
                    {formatTime(timeLeft)}
                  </Typography>
                  <Box sx={{ width: 40 }}>
                    <CircularProgress
                      variant="determinate"
                      value={getTimerProgress()}
                      size={35}
                      thickness={6}
                      color={getTimerColor()}
                    />
                  </Box>
                </Box>
              </Box>
              
              {/* Enhanced Progress Bar */}
              <LinearProgress 
                variant="determinate" 
                value={progress} 
                sx={{ 
                  height: 12, 
                  borderRadius: 6,
                  background: 'rgba(0,0,0,0.3)',
                  '& .MuiLinearProgress-bar': {
                    borderRadius: 6,
                    background: 'linear-gradient(90deg, #9370db 0%, #8a2be2 50%, #dda0dd 100%)',
                    boxShadow: '0 0 10px rgba(147, 112, 219, 0.5)'
                  }
                }} 
              />
            </Box>

            {/* Question Card */}
            <Card sx={{ 
              mb: 4, 
              borderRadius: '20px',
              background: 'linear-gradient(135deg, rgba(147, 112, 219, 0.05) 0%, rgba(75, 0, 130, 0.05) 100%)',
              border: '2px solid rgba(147, 112, 219, 0.2)',
              boxShadow: '0 15px 35px rgba(0,0,0,0.2)',
              backdropFilter: 'blur(20px)'
            }}>
              <CardContent sx={{ p: { xs: 3, md: 4 } }}>
                <Box sx={{ 
                  display: 'flex', 
                  justifyContent: 'space-between', 
                  alignItems: 'flex-start', 
                  mb: 3,
                  flexWrap: 'wrap',
                  gap: 2
                }}>
                  <Typography 
                    variant="h5" 
                    sx={{ 
                      fontWeight: 600,
                      color: '#dda0dd',
                      flex: 1,
                      minWidth: '200px'
                    }}
                  >
                    {question.title}
                  </Typography>
                  <Chip 
                    label={`⭐ ${question.marks} marks`} 
                    sx={{
                      background: 'linear-gradient(135deg, #8a2be2 0%, #9932cc 100%)',
                      color: 'white',
                      fontWeight: 600,
                      fontSize: '0.875rem',
                      boxShadow: '0 4px 12px rgba(138, 43, 226, 0.3)'
                    }}
                  />
                </Box>
                
                <Typography 
                  variant="body1" 
                  sx={{ 
                    mb: 4, 
                    fontSize: '1.1rem',
                    lineHeight: 1.7,
                    color: '#e6e6fa',
                    background: 'rgba(221, 160, 221, 0.05)',
                    padding: '20px',
                    borderRadius: '12px',
                    border: '1px solid rgba(221, 160, 221, 0.1)'
                  }}
                >
                  {question.question}
                </Typography>
                
                {/* Enhanced Options */}
                <RadioGroup
                  value={answers[question._id] !== undefined ? String(answers[question._id]) : ''}
                  onChange={(e) => {
                    const selectedIndex = parseInt(e.target.value);
                    handleAnswerChange(question._id, selectedIndex);
                  }}
                  sx={{ gap: 2 }}
                >
                  {question.options.map((option, index) => (
                    <FormControlLabel
                      key={option._id || index}
                      value={String(index)}
                      control={
                        <Radio 
                          sx={{ 
                            color: 'rgba(147, 112, 219, 0.6)',
                            '&.Mui-checked': { 
                              color: '#9370db' 
                            }
                          }} 
                        />
                      }
                      label={
                        <Typography sx={{ 
                          fontSize: '1.1rem', 
                          padding: '8px 0',
                          color: '#e6e6fa'
                        }}>
                          {option.text}
                        </Typography>
                      }
                      sx={{
                        margin: 0,
                        padding: '16px 20px',
                        borderRadius: '15px',
                        transition: 'all 0.3s ease',
                        cursor: 'pointer',
                        background: answers[question._id] === index 
                          ? 'linear-gradient(135deg, rgba(147, 112, 219, 0.15) 0%, rgba(138, 43, 226, 0.15) 100%)'
                          : 'rgba(25, 25, 45, 0.3)',
                        border: answers[question._id] === index 
                          ? '2px solid rgba(147, 112, 219, 0.5)'
                          : '2px solid rgba(147, 112, 219, 0.1)',
                        '&:hover': {
                          background: 'rgba(147, 112, 219, 0.08)',
                          border: '2px solid rgba(147, 112, 219, 0.3)',
                          transform: 'translateY(-2px)',
                          boxShadow: '0 8px 20px rgba(147, 112, 219, 0.2)'
                        }
                      }}
                    />
                  ))}
                </RadioGroup>
              </CardContent>
            </Card>

            {/* Enhanced Navigation Buttons */}
            <Box sx={{ 
              display: 'flex', 
              justifyContent: 'space-between', 
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: 3
            }}>
              <Button
                onClick={handlePrevious}
                disabled={currentQuestion === 0}
                variant="outlined"
                size="large"
                sx={{ 
                  minWidth: '140px',
                  fontWeight: 600,
                  borderWidth: 2,
                  borderColor: 'rgba(147, 112, 219, 0.5)',
                  color: '#dda0dd',
                  borderRadius: '15px',
                  padding: '12px 24px',
                  '&:hover': { 
                    borderWidth: 2,
                    borderColor: '#dda0dd',
                    background: 'rgba(221, 160, 221, 0.08)',
                    transform: 'translateY(-2px)'
                  },
                  '&:disabled': {
                    borderColor: 'rgba(147, 112, 219, 0.2)',
                    color: 'rgba(221, 160, 221, 0.3)'
                  }
                }}
              >
                ← Previous
              </Button>
              
              <Box sx={{ display: 'flex', gap: 2 }}>
                {currentQuestion === questions.length - 1 ? (
                  <Button
                    onClick={() => setShowConfirmDialog(true)}
                    variant="contained"
                    size="large"
                    disabled={answeredCount !== questions.length}
                    sx={{ 
                      minWidth: '160px',
                      fontWeight: 700,
                      borderRadius: '15px',
                      padding: '12px 24px',
                      background: 'linear-gradient(135deg, #32cd32 0%, #90ee90 100%)',
                      boxShadow: '0 8px 25px rgba(50, 205, 50, 0.4)',
                      '&:hover': { 
                        boxShadow: '0 12px 35px rgba(50, 205, 50, 0.6)',
                        transform: 'translateY(-3px)'
                      },
                      '&:disabled': {
                        background: 'rgba(100, 100, 100, 0.3)',
                        color: 'rgba(255, 255, 255, 0.3)'
                      }
                    }}
                  >
                    🏁 Submit Exam
                  </Button>
                ) : (
                  <Button
                    onClick={handleNext}
                    variant="contained"
                    size="large"
                    sx={{ 
                      minWidth: '140px',
                      fontWeight: 600,
                      borderRadius: '15px',
                      padding: '12px 24px',
                      background: 'linear-gradient(135deg, #9370db 0%, #8a2be2 100%)',
                      boxShadow: '0 8px 25px rgba(147, 112, 219, 0.4)',
                      '&:hover': { 
                        boxShadow: '0 12px 35px rgba(147, 112, 219, 0.6)',
                        transform: 'translateY(-3px)'
                      }
                    }}
                  >
                    Next →
                  </Button>
                )}
              </Box>
            </Box>
          </Paper>
        </Box>

        {/* Enhanced Time Up Dialog */}
        <Dialog
          open={showTimeUpDialog}
          onClose={() => {}}
          maxWidth="sm"
          fullWidth
          PaperProps={{
            sx: {
              borderRadius: '20px',
              background: 'linear-gradient(135deg, rgba(25, 25, 45, 0.95) 0%, rgba(15, 15, 35, 0.95) 100%)',
              backdropFilter: 'blur(20px)',
              border: '2px solid rgba(255, 165, 0, 0.3)',
              boxShadow: '0 20px 40px rgba(255, 165, 0, 0.2)'
            }
          }}
        >
          <DialogTitle sx={{ 
            display: 'flex', 
            alignItems: 'center', 
            gap: 2,
            background: 'linear-gradient(135deg, #ffa500 0%, #ffb74d 100%)',
            color: 'white',
            borderRadius: '20px 20px 0 0',
            padding: '20px 24px'
          }}>
            <Warning sx={{ fontSize: 32 }} />
            <Typography variant="h5" sx={{ fontWeight: 700 }}>
              ⏰ Time's Up!
            </Typography>
          </DialogTitle>
          <DialogContent sx={{ mt: 2, color: '#e6e6fa' }}>
            <Typography variant="h6" sx={{ mb: 2, color: '#dda0dd' }}>
              The time limit for this question has expired.
            </Typography>
            <Typography variant="body1" sx={{ color: '#c8c8c8' }}>
              {currentQuestion === questions.length - 1 
                ? "This was the last question. Your exam will be submitted automatically."
                : "We'll move you to the next question automatically."
              }
            </Typography>
          </DialogContent>
          <DialogActions sx={{ padding: '20px 24px' }}>
            <Button 
              onClick={handleTimeUpConfirm}
              variant="contained"
              fullWidth
              sx={{
                borderRadius: '15px',
                padding: '12px 24px',
                background: 'linear-gradient(135deg, #ffa500 0%, #ffb74d 100%)',
                fontWeight: 600,
                fontSize: '1.1rem'
              }}
            >
              {currentQuestion === questions.length - 1 ? '🏁 Submit Exam' : '➡️ Continue'}
            </Button>
          </DialogActions>
        </Dialog>

        {/* Enhanced Confirmation Dialog */}
        <Dialog
          open={showConfirmDialog}
          onClose={() => setShowConfirmDialog(false)}
          maxWidth="sm"
          fullWidth
          PaperProps={{
            sx: {
              borderRadius: '20px',
              background: 'linear-gradient(135deg, rgba(25, 25, 45, 0.95) 0%, rgba(15, 15, 35, 0.95) 100%)',
              backdropFilter: 'blur(20px)',
              border: '2px solid rgba(50, 205, 50, 0.3)',
              boxShadow: '0 20px 40px rgba(50, 205, 50, 0.2)'
            }
          }}
        >
          <DialogTitle sx={{ 
            display: 'flex', 
            alignItems: 'center', 
            gap: 2,
            background: 'linear-gradient(135deg, #32cd32 0%, #90ee90 100%)',
            color: 'white',
            borderRadius: '20px 20px 0 0',
            padding: '20px 24px'
          }}>
            <CheckCircle sx={{ fontSize: 32 }} />
            <Typography variant="h5" sx={{ fontWeight: 700 }}>
              🏁 Submit Exam
            </Typography>
          </DialogTitle>
          <DialogContent sx={{ mt: 3, color: '#e6e6fa' }}>
            <Typography variant="h6" sx={{ mb: 3, color: '#dda0dd' }}>
              Are you sure you want to submit your exam?
            </Typography>
            <Box sx={{ 
              display: 'flex', 
              gap: 4, 
              justifyContent: 'center',
              p: 3,
              background: 'rgba(147, 112, 219, 0.08)',
              borderRadius: '15px',
              border: '1px solid rgba(147, 112, 219, 0.2)'
            }}>
              <Box sx={{ textAlign: 'center' }}>
                <Typography variant="h4" sx={{ 
                  color: '#32cd32', 
                  fontWeight: 700,
                  mb: 1
                }}>
                  {answeredCount}
                </Typography>
                <Typography variant="body1" sx={{ color: '#c8c8c8' }}>
                  ✅ Answered
                </Typography>
              </Box>
              <Box sx={{ textAlign: 'center' }}>
                <Typography variant="h4" sx={{ 
                  color: '#ffa500', 
                  fontWeight: 700,
                  mb: 1
                }}>
                  {questions.length - answeredCount}
                </Typography>
                <Typography variant="body1" sx={{ color: '#c8c8c8' }}>
                  ❓ Unanswered
                </Typography>
              </Box>
              <Box sx={{ textAlign: 'center' }}>
                <Typography variant="h4" sx={{ 
                  color: '#9370db', 
                  fontWeight: 700,
                  mb: 1
                }}>
                  {questions.reduce((sum, q) => sum + q.marks, 0)}
                </Typography>
                <Typography variant="body1" sx={{ color: '#c8c8c8' }}>
                  🎯 Total Marks
                </Typography>
              </Box>
            </Box>
          </DialogContent>
          <DialogActions sx={{ p: 3, gap: 2 }}>
            <Button 
              onClick={() => setShowConfirmDialog(false)}
              variant="outlined"
              size="large"
              sx={{
                borderRadius: '15px',
                borderColor: 'rgba(147, 112, 219, 0.5)',
                color: '#dda0dd',
                padding: '12px 24px',
                '&:hover': {
                  borderColor: '#dda0dd',
                  background: 'rgba(221, 160, 221, 0.08)'
                }
              }}
            >
              Cancel
            </Button>
            <Button 
              onClick={handleSubmitConfirm}
              variant="contained"
              disabled={submitting}
              size="large"
              sx={{ 
                minWidth: '140px',
                borderRadius: '15px',
                padding: '12px 24px',
                background: 'linear-gradient(135deg, #32cd32 0%, #90ee90 100%)',
                fontWeight: 600
              }}
            >
              {submitting ? (
                <>
                  <CircularProgress size={20} color="inherit" sx={{ mr: 1 }} />
                  Submitting...
                </>
              ) : (
                '🚀 Submit'
              )}
            </Button>
          </DialogActions>
        </Dialog>
      </Box>
    </ThemeProvider>
  );
};

export default TakeExam;
