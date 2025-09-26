import React, { useState } from 'react';
import {
  Container,
  Paper,
  TextField,
  Button,
  Typography,
  Box,
  Alert,
  InputAdornment,
  IconButton,
} from '@mui/material';
import { Visibility, VisibilityOff, Email, Lock } from '@mui/icons-material';
import { useAuth } from '../../context/AuthContext';
import { authAPI } from '../../services/api';
import { useNavigate } from 'react-router-dom';

const Login = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const response = await authAPI.login(formData);
      login(response.data);
      
      if (response.data.role === 'teacher') {
        navigate('/teacher-dashboard');
      } else {
        navigate('/student-dashboard');
      }
    } catch (error) {
      setError(error.response?.data?.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  const handleClickShowPassword = () => {
    setShowPassword(!showPassword);
  };

  // 3D Background spheres component
  const Background3D = () => (
    <Box
      sx={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        overflow: 'hidden',
        zIndex: 1,
        '& .sphere': {
          position: 'absolute',
          borderRadius: '50%',
          animation: 'float3D 12s ease-in-out infinite',
        },
        '& .sphere1': {
          width: '120px',
          height: '120px',
          background: 'radial-gradient(circle at 30% 30%, rgba(25, 118, 210, 0.8), rgba(25, 118, 210, 0.3))',
          top: '10%',
          left: '15%',
          boxShadow: '0 20px 40px rgba(25, 118, 210, 0.3), inset -5px -5px 10px rgba(0,0,0,0.1)',
          animationDelay: '0s',
        },
        '& .sphere2': {
          width: '80px',
          height: '80px',
          background: 'radial-gradient(circle at 30% 30%, rgba(66, 165, 245, 0.8), rgba(66, 165, 245, 0.3))',
          top: '60%',
          right: '20%',
          boxShadow: '0 15px 30px rgba(66, 165, 245, 0.3), inset -3px -3px 8px rgba(0,0,0,0.1)',
          animationDelay: '-4s',
        },
        '& .sphere3': {
          width: '60px',
          height: '60px',
          background: 'radial-gradient(circle at 30% 30%, rgba(25, 118, 210, 0.9), rgba(66, 165, 245, 0.4))',
          top: '25%',
          right: '10%',
          boxShadow: '0 12px 25px rgba(25, 118, 210, 0.4), inset -2px -2px 6px rgba(0,0,0,0.1)',
          animationDelay: '-2s',
        },
        '& .cube': {
          position: 'absolute',
          animation: 'rotate3D 20s linear infinite',
          transformStyle: 'preserve-3d',
        },
        '& .cube1': {
          width: '40px',
          height: '40px',
          background: 'linear-gradient(45deg, rgba(25, 118, 210, 0.7), rgba(66, 165, 245, 0.5))',
          top: '20%',
          right: '30%',
          boxShadow: '0 10px 20px rgba(25, 118, 210, 0.3)',
          animationDelay: '0s',
        },
        '& .cube2': {
          width: '30px',
          height: '30px',
          background: 'linear-gradient(45deg, rgba(66, 165, 245, 0.7), rgba(25, 118, 210, 0.5))',
          bottom: '20%',
          left: '25%',
          boxShadow: '0 8px 16px rgba(66, 165, 245, 0.3)',
          animationDelay: '-10s',
        },
        '@keyframes float3D': {
          '0%, 100%': { 
            transform: 'translateY(0px) rotateX(0deg) rotateY(0deg) rotateZ(0deg)'
          },
          '33%': { 
            transform: 'translateY(-25px) rotateX(15deg) rotateY(15deg) rotateZ(5deg)'
          },
          '66%': { 
            transform: 'translateY(-15px) rotateX(-10deg) rotateY(-10deg) rotateZ(-5deg)'
          }
        },
        '@keyframes rotate3D': {
          '0%': { transform: 'rotateX(0deg) rotateY(0deg) rotateZ(0deg)' },
          '100%': { transform: 'rotateX(360deg) rotateY(180deg) rotateZ(90deg)' }
        },
      }}
    >
      <Box className="sphere sphere1" />
      <Box className="sphere sphere2" />
      <Box className="sphere sphere3" />
      <Box className="cube cube1" />
      <Box className="cube cube2" />
    </Box>
  );

  return (
    <Box
      sx={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 25%, #667eea 50%, #764ba2 75%, #667eea 100%)',
        fontFamily: '"Inter", "Segoe UI", Tahoma, Geneva, Verdana, sans-serif',
        position: 'relative',
        overflow: 'hidden',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        perspective: '1500px',
      }}
    >
      <Background3D />
      
      <Container maxWidth="sm" sx={{ zIndex: 2, position: 'relative' }}>
        <Box
          sx={{
            mt: 2,
            transform: 'perspective(1000px) rotateX(2deg)',
            transition: 'all 0.6s cubic-bezier(0.23, 1, 0.32, 1)',
            '&:hover': {
              transform: 'perspective(1000px) rotateX(0deg) translateY(-8px)',
            },
          }}
        >
          <Paper
            elevation={0}
            sx={{
              p: { xs: 3, sm: 5 },
              borderRadius: '32px',
              background: 'rgba(255, 255, 255, 0.95)',
              backdropFilter: 'blur(25px) saturate(200%)',
              border: '1px solid rgba(255, 255, 255, 0.3)',
              boxShadow: `
                0 25px 80px rgba(0, 0, 0, 0.15), 
                0 12px 40px rgba(0, 0, 0, 0.1), 
                0 6px 18px rgba(25, 118, 210, 0.12), 
                inset 0 1px 0 rgba(255, 255, 255, 0.7)
              `,
              position: 'relative',
              overflow: 'hidden',
            }}
          >
            {/* 3D Header */}
            <Box sx={{ textAlign: 'center', mb: 4 }}>
              <Box
                sx={{
                  width: { xs: 70, sm: 90 },
                  height: { xs: 70, sm: 90 },
                  borderRadius: '50%',
                  background: 'linear-gradient(135deg, #1976d2, #42a5f5)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  margin: '0 auto 1.5rem',
                  boxShadow: `
                    0 18px 50px rgba(25, 118, 210, 0.45),
                    0 10px 30px rgba(0, 0, 0, 0.12),
                    inset 0 2px 0 rgba(255, 255, 255, 0.35)
                  `,
                  transform: 'perspective(500px) rotateX(10deg)',
                  transition: 'all 0.4s ease',
                  '&:hover': {
                    transform: 'perspective(500px) rotateX(0deg) rotateY(15deg) translateZ(10px)',
                    boxShadow: '0 20px 60px rgba(25, 118, 210, 0.5)',
                  },
                }}
              >
                <Lock
                  sx={{
                    color: 'white',
                    fontSize: { xs: '2rem', sm: '2.5rem' },
                    filter: 'drop-shadow(0 2px 4px rgba(0, 0, 0, 0.3))',
                  }}
                />
              </Box>
              
              <Typography
                variant="h3"
                sx={{
                  fontWeight: 800,
                  background: 'linear-gradient(135deg, #1976d2, #42a5f5)',
                  backgroundClip: 'text',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  mb: 1,
                  textShadow: '0 2px 4px rgba(0, 0, 0, 0.1)',
                  fontSize: { xs: '2rem', sm: '3rem' },
                }}
              >
                Exam Portal
              </Typography>
              
              <Typography
                variant="h6"
                sx={{
                  color: '#666',
                  fontWeight: 400,
                  opacity: 0.8,
                  fontSize: { xs: '1rem', sm: '1.25rem' },
                }}
              >
                Welcome Back! Please sign in to continue
              </Typography>
            </Box>
            
            {error && (
              <Alert 
                severity="error" 
                sx={{ 
                  mb: 2, 
                  borderRadius: '12px',
                  backdropFilter: 'blur(10px)'
                }}
              >
                {error}
              </Alert>
            )}
            
            <form onSubmit={handleSubmit}>
              <TextField
                fullWidth
                label="Email Address"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                margin="normal"
                required
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <Email sx={{ color: 'rgba(25, 118, 210, 0.7)', mr: 0.5 }} />
                    </InputAdornment>
                  ),
                }}
                sx={{
                  mb: 2,
                  '& .MuiOutlinedInput-root': {
                    borderRadius: '16px',
                    background: 'rgba(255, 255, 255, 0.9)',
                    backdropFilter: 'blur(10px)',
                    transition: 'all 0.3s ease',
                    boxShadow: 'inset 0 3px 6px rgba(0, 0, 0, 0.06), 0 2px 5px rgba(0, 0, 0, 0.08)',
                    '&:hover': {
                      transform: 'translateY(-2px)',
                      boxShadow: '0 8px 25px rgba(25, 118, 210, 0.15)',
                    },
                    '&.Mui-focused': {
                      transform: 'translateY(-3px) scale(1.02)',
                      boxShadow: '0 12px 35px rgba(25, 118, 210, 0.2)',
                    },
                  },
                }}
              />
              
              <TextField
                fullWidth
                label="Password"
                name="password"
                type={showPassword ? 'text' : 'password'}
                value={formData.password}
                onChange={handleChange}
                margin="normal"
                required
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <Lock sx={{ color: 'rgba(25, 118, 210, 0.7)', mr: 0.5 }} />
                    </InputAdornment>
                  ),
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton
                        onClick={handleClickShowPassword}
                        edge="end"
                        sx={{
                          transition: 'all 0.3s ease',
                          '&:hover': {
                            transform: 'scale(1.1) rotateZ(15deg)',
                          },
                        }}
                      >
                        {showPassword ? <VisibilityOff /> : <Visibility />}
                      </IconButton>
                    </InputAdornment>
                  ),
                }}
                sx={{
                  mb: 3,
                  '& .MuiOutlinedInput-root': {
                    borderRadius: '16px',
                    background: 'rgba(255, 255, 255, 0.9)',
                    backdropFilter: 'blur(10px)',
                    transition: 'all 0.3s ease',
                    boxShadow: 'inset 0 3px 6px rgba(0, 0, 0, 0.06), 0 2px 5px rgba(0, 0, 0, 0.08)',
                    '&:hover': {
                      transform: 'translateY(-2px)',
                      boxShadow: '0 8px 25px rgba(25, 118, 210, 0.15)',
                    },
                    '&.Mui-focused': {
                      transform: 'translateY(-3px) scale(1.02)',
                      boxShadow: '0 12px 35px rgba(25, 118, 210, 0.2)',
                    },
                  },
                }}
              />
              
              <Button
                type="submit"
                fullWidth
                variant="contained"
                disabled={loading}
                sx={{
                  mt: 2,
                  mb: 2,
                  borderRadius: '16px',
                  padding: { xs: '14px', sm: '18px' },
                  fontSize: { xs: '16px', sm: '18px' },
                  fontWeight: 700,
                  background: 'linear-gradient(135deg, #1976d2 0%, #42a5f5 100%)',
                  boxShadow: `
                    0 10px 30px rgba(25, 118, 210, 0.35),
                    0 6px 15px rgba(0, 0, 0, 0.12),
                    inset 0 2px 0 rgba(255, 255, 255, 0.25)
                  `,
                  transition: 'all 0.5s cubic-bezier(0.23, 1, 0.32, 1)',
                  textShadow: '0 1px 3px rgba(0, 0, 0, 0.25)',
                  position: 'relative',
                  overflow: 'hidden',
                  '&::before': {
                    content: '""',
                    position: 'absolute',
                    top: 0,
                    left: '-100%',
                    width: '100%',
                    height: '100%',
                    background: 'linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.2), transparent)',
                    transition: 'left 0.5s',
                  },
                  '&:hover:not(:disabled)': {
                    background: 'linear-gradient(135deg, #1565c0 0%, #1976d2 100%)',
                    transform: 'perspective(600px) rotateX(-8deg) translateY(-4px) translateZ(12px)',
                    boxShadow: `
                      0 20px 50px rgba(25, 118, 210, 0.45),
                      0 12px 30px rgba(0, 0, 0, 0.18),
                      inset 0 2px 0 rgba(255, 255, 255, 0.35)
                    `,
                    '&::before': {
                      left: '100%',
                    },
                  },
                  '&:active': {
                    transform: 'perspective(600px) rotateX(3deg) translateY(2px)',
                    boxShadow: '0 6px 20px rgba(25, 118, 210, 0.35), 0 3px 10px rgba(0, 0, 0, 0.12)',
                  },
                  '&:disabled': {
                    opacity: 0.7,
                    transform: 'none',
                  },
                }}
              >
                {loading ? (
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    🔄 Logging in...
                  </Box>
                ) : (
                  'Sign In 🚀'
                )}
              </Button>
            </form>
            
            {/* Divider */}
            <Box sx={{ display: 'flex', alignItems: 'center', my: 3, gap: 2 }}>
              <Box
                sx={{
                  flex: 1,
                  height: '1px',
                  background: 'linear-gradient(90deg, transparent, rgba(25, 118, 210, 0.3), transparent)',
                }}
              />
              <Typography
                sx={{
                  fontSize: '0.875rem',
                  color: 'rgba(25, 118, 210, 0.6)',
                  fontWeight: 600,
                }}
              >
                OR
              </Typography>
              <Box
                sx={{
                  flex: 1,
                  height: '1px',
                  background: 'linear-gradient(90deg, transparent, rgba(25, 118, 210, 0.3), transparent)',
                }}
              />
            </Box>
            
            <Button
              fullWidth
              variant="outlined"
              onClick={() => navigate('/register')}
              sx={{
                borderRadius: '14px',
                padding: { xs: '12px', sm: '14px' },
                fontSize: { xs: '14px', sm: '16px' },
                fontWeight: 600,
                border: '2px solid rgba(25, 118, 210, 0.3)',
                color: '#1976d2',
                background: 'rgba(255, 255, 255, 0.8)',
                backdropFilter: 'blur(10px)',
                transition: 'all 0.3s ease',
                boxShadow: '0 6px 15px rgba(0, 0, 0, 0.06), inset 0 1px 0 rgba(255, 255, 255, 0.9)',
                '&:hover': {
                  background: 'rgba(25, 118, 210, 0.05)',
                  border: '2px solid #1976d2',
                  transform: 'perspective(600px) rotateX(-3deg) translateY(-3px)',
                  boxShadow: '0 12px 30px rgba(25, 118, 210, 0.18), 0 6px 20px rgba(0, 0, 0, 0.12)',
                },
              }}
            >
              Don't have an account? Register ✨
            </Button>
          </Paper>
        </Box>
      </Container>
    </Box>
  );
};

export default Login;
