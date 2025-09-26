import React, { useState } from 'react';
import {
  Container,
  Paper,
  TextField,
  Button,
  Typography,
  Box,
  Alert,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  InputAdornment,
  IconButton,
} from '@mui/material';
import { 
  Visibility, 
  VisibilityOff, 
  Person, 
  Email, 
  Lock, 
  School,
  PersonAdd
} from '@mui/icons-material';
import { useAuth } from '../../context/AuthContext';
import { authAPI } from '../../services/api';
import { useNavigate } from 'react-router-dom';

const Register = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    role: '',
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
      const response = await authAPI.register(formData);
      login(response.data);
      
      if (response.data.role === 'teacher') {
        navigate('/teacher-dashboard');
      } else {
        navigate('/student-dashboard');
      }
    } catch (error) {
      setError(error.response?.data?.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  const handleClickShowPassword = () => {
    setShowPassword(!showPassword);
  };

  // 3D Background component - SAME BLUE THEME AS LOGIN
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
          animation: 'floatRegister3D 15s ease-in-out infinite',
        },
        '& .sphere1': {
          width: '150px',
          height: '150px',
          background: 'radial-gradient(circle at 25% 25%, rgba(25, 118, 210, 0.8), rgba(25, 118, 210, 0.3))',
          top: '8%',
          left: '10%',
          boxShadow: '0 25px 50px rgba(25, 118, 210, 0.4), inset -8px -8px 15px rgba(0,0,0,0.12)',
          animationDelay: '0s',
        },
        '& .sphere2': {
          width: '100px',
          height: '100px',
          background: 'radial-gradient(circle at 25% 25%, rgba(66, 165, 245, 0.8), rgba(66, 165, 245, 0.4))',
          top: '65%',
          right: '12%',
          boxShadow: '0 20px 40px rgba(66, 165, 245, 0.4), inset -6px -6px 12px rgba(0,0,0,0.12)',
          animationDelay: '-5s',
        },
        '& .sphere3': {
          width: '80px',
          height: '80px',
          background: 'radial-gradient(circle at 25% 25%, rgba(25, 118, 210, 0.9), rgba(66, 165, 245, 0.5))',
          top: '20%',
          right: '8%',
          boxShadow: '0 18px 35px rgba(25, 118, 210, 0.4), inset -4px -4px 10px rgba(0,0,0,0.1)',
          animationDelay: '-2.5s',
        },
        '& .diamond': {
          position: 'absolute',
          animation: 'rotateDiamond3D 25s linear infinite',
          transformStyle: 'preserve-3d',
        },
        '& .diamond1': {
          width: '60px',
          height: '60px',
          background: 'linear-gradient(135deg, rgba(25, 118, 210, 0.8), rgba(66, 165, 245, 0.6))',
          top: '15%',
          right: '25%',
          clipPath: 'polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)',
          boxShadow: '0 15px 30px rgba(25, 118, 210, 0.3)',
          animationDelay: '0s',
        },
        '& .diamond2': {
          width: '45px',
          height: '45px',
          background: 'linear-gradient(135deg, rgba(66, 165, 245, 0.8), rgba(25, 118, 210, 0.6))',
          bottom: '25%',
          left: '18%',
          clipPath: 'polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)',
          boxShadow: '0 12px 25px rgba(66, 165, 245, 0.3)',
          animationDelay: '-12s',
        },
        '& .octagon': {
          position: 'absolute',
          animation: 'spinOctagon3D 20s linear infinite',
          transformStyle: 'preserve-3d',
        },
        '& .octagon1': {
          width: '50px',
          height: '50px',
          background: 'linear-gradient(45deg, rgba(25, 118, 210, 0.7), rgba(66, 165, 245, 0.5))',
          top: '35%',
          left: '5%',
          clipPath: 'polygon(30% 0%, 70% 0%, 100% 30%, 100% 70%, 70% 100%, 30% 100%, 0% 70%, 0% 30%)',
          boxShadow: '0 12px 25px rgba(25, 118, 210, 0.3)',
        },
        '@keyframes floatRegister3D': {
          '0%, 100%': { 
            transform: 'translateY(0px) rotateX(0deg) rotateY(0deg) rotateZ(0deg)'
          },
          '25%': { 
            transform: 'translateY(-30px) rotateX(20deg) rotateY(20deg) rotateZ(10deg)'
          },
          '50%': { 
            transform: 'translateY(-15px) rotateX(-15deg) rotateY(-15deg) rotateZ(-10deg)'
          },
          '75%': { 
            transform: 'translateY(-25px) rotateX(10deg) rotateY(-10deg) rotateZ(15deg)'
          }
        },
        '@keyframes rotateDiamond3D': {
          '0%': { transform: 'rotateX(0deg) rotateY(0deg) rotateZ(0deg)' },
          '100%': { transform: 'rotateX(360deg) rotateY(270deg) rotateZ(180deg)' }
        },
        '@keyframes spinOctagon3D': {
          '0%': { transform: 'rotateZ(0deg) rotateY(0deg)' },
          '100%': { transform: 'rotateZ(360deg) rotateY(180deg)' }
        },
      }}
    >
      <Box className="sphere sphere1" />
      <Box className="sphere sphere2" />
      <Box className="sphere sphere3" />
      <Box className="diamond diamond1" />
      <Box className="diamond diamond2" />
      <Box className="octagon octagon1" />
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
        perspective: '1800px',
        py: 2,
      }}
    >
      <Background3D />
      
      <Container maxWidth="sm" sx={{ zIndex: 2, position: 'relative' }}>
        <Box
          sx={{
            transform: 'perspective(1200px) rotateX(3deg)',
            transition: 'all 0.7s cubic-bezier(0.23, 1, 0.32, 1)',
            '&:hover': {
              transform: 'perspective(1200px) rotateX(0deg) translateY(-10px)',
            },
          }}
        >
          <Paper
            elevation={0}
            sx={{
              p: { xs: 3, sm: 5 },
              borderRadius: '36px',
              background: 'rgba(255, 255, 255, 0.96)',
              backdropFilter: 'blur(30px) saturate(200%)',
              border: '1px solid rgba(255, 255, 255, 0.35)',
              boxShadow: `
                0 30px 90px rgba(0, 0, 0, 0.18), 
                0 15px 50px rgba(0, 0, 0, 0.12), 
                0 8px 25px rgba(25, 118, 210, 0.15), 
                inset 0 2px 0 rgba(255, 255, 255, 0.8)
              `,
              position: 'relative',
              overflow: 'hidden',
            }}
          >
            {/* 3D Header - SAME BLUE THEME */}
            <Box sx={{ textAlign: 'center', mb: 4 }}>
              <Box
                sx={{
                  width: { xs: 80, sm: 100 },
                  height: { xs: 80, sm: 100 },
                  borderRadius: '50%',
                  background: 'linear-gradient(135deg, #1976d2, #42a5f5)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  margin: '0 auto 2rem',
                  boxShadow: `
                    0 20px 60px rgba(25, 118, 210, 0.5),
                    0 12px 35px rgba(0, 0, 0, 0.15),
                    inset 0 3px 0 rgba(255, 255, 255, 0.4)
                  `,
                  transform: 'perspective(600px) rotateX(12deg)',
                  transition: 'all 0.5s ease',
                  '&:hover': {
                    transform: 'perspective(600px) rotateX(0deg) rotateY(20deg) translateZ(15px)',
                    boxShadow: '0 25px 70px rgba(25, 118, 210, 0.6)',
                  },
                }}
              >
                <PersonAdd
                  sx={{
                    color: 'white',
                    fontSize: { xs: '2.2rem', sm: '2.8rem' },
                    filter: 'drop-shadow(0 3px 6px rgba(0, 0, 0, 0.4))',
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
                  textShadow: '0 3px 6px rgba(0, 0, 0, 0.12)',
                  fontSize: { xs: '2.2rem', sm: '3.2rem' },
                }}
              >
                Join Exam Portal
              </Typography>
              
              <Typography
                variant="h6"
                sx={{
                  color: '#666',
                  fontWeight: 400,
                  opacity: 0.85,
                  fontSize: { xs: '1rem', sm: '1.3rem' },
                }}
              >
                Create your account to get started
              </Typography>
            </Box>
            
            {error && (
              <Alert 
                severity="error" 
                sx={{ 
                  mb: 3, 
                  borderRadius: '16px',
                  backdropFilter: 'blur(15px)',
                  background: 'rgba(244, 67, 54, 0.1)',
                }}
              >
                {error}
              </Alert>
            )}
            
            <form onSubmit={handleSubmit}>
              <TextField
                fullWidth
                label="Full Name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                margin="normal"
                required
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <Person sx={{ color: 'rgba(25, 118, 210, 0.7)', mr: 0.5 }} />
                    </InputAdornment>
                  ),
                }}
                sx={{
                  mb: 2,
                  '& .MuiOutlinedInput-root': {
                    borderRadius: '18px',
                    background: 'rgba(255, 255, 255, 0.92)',
                    backdropFilter: 'blur(12px)',
                    transition: 'all 0.4s ease',
                    boxShadow: 'inset 0 3px 8px rgba(0, 0, 0, 0.06), 0 3px 8px rgba(0, 0, 0, 0.08)',
                    '&:hover': {
                      transform: 'translateY(-3px)',
                      boxShadow: '0 10px 30px rgba(25, 118, 210, 0.18)',
                    },
                    '&.Mui-focused': {
                      transform: 'translateY(-4px) scale(1.02)',
                      boxShadow: '0 15px 40px rgba(25, 118, 210, 0.25)',
                    },
                  },
                }}
              />
              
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
                      <Email sx={{ color: 'rgba(66, 165, 245, 0.7)', mr: 0.5 }} />
                    </InputAdornment>
                  ),
                }}
                sx={{
                  mb: 2,
                  '& .MuiOutlinedInput-root': {
                    borderRadius: '18px',
                    background: 'rgba(255, 255, 255, 0.92)',
                    backdropFilter: 'blur(12px)',
                    transition: 'all 0.4s ease',
                    boxShadow: 'inset 0 3px 8px rgba(0, 0, 0, 0.06), 0 3px 8px rgba(0, 0, 0, 0.08)',
                    '&:hover': {
                      transform: 'translateY(-3px)',
                      boxShadow: '0 10px 30px rgba(66, 165, 245, 0.18)',
                    },
                    '&.Mui-focused': {
                      transform: 'translateY(-4px) scale(1.02)',
                      boxShadow: '0 15px 40px rgba(66, 165, 245, 0.25)',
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
                            transform: 'scale(1.15) rotateZ(20deg)',
                          },
                        }}
                      >
                        {showPassword ? <VisibilityOff /> : <Visibility />}
                      </IconButton>
                    </InputAdornment>
                  ),
                }}
                sx={{
                  mb: 2,
                  '& .MuiOutlinedInput-root': {
                    borderRadius: '18px',
                    background: 'rgba(255, 255, 255, 0.92)',
                    backdropFilter: 'blur(12px)',
                    transition: 'all 0.4s ease',
                    boxShadow: 'inset 0 3px 8px rgba(0, 0, 0, 0.06), 0 3px 8px rgba(0, 0, 0, 0.08)',
                    '&:hover': {
                      transform: 'translateY(-3px)',
                      boxShadow: '0 10px 30px rgba(25, 118, 210, 0.18)',
                    },
                    '&.Mui-focused': {
                      transform: 'translateY(-4px) scale(1.02)',
                      boxShadow: '0 15px 40px rgba(25, 118, 210, 0.25)',
                    },
                  },
                }}
              />
              
              <FormControl 
                fullWidth 
                margin="normal" 
                required
                sx={{
                  mb: 3,
                  '& .MuiOutlinedInput-root': {
                    borderRadius: '18px',
                    background: 'rgba(255, 255, 255, 0.92)',
                    backdropFilter: 'blur(12px)',
                    transition: 'all 0.4s ease',
                    boxShadow: 'inset 0 3px 8px rgba(0, 0, 0, 0.06), 0 3px 8px rgba(0, 0, 0, 0.08)',
                    '&:hover': {
                      transform: 'translateY(-3px)',
                      boxShadow: '0 10px 30px rgba(66, 165, 245, 0.18)',
                    },
                    '&.Mui-focused': {
                      transform: 'translateY(-4px) scale(1.02)',
                      boxShadow: '0 15px 40px rgba(66, 165, 245, 0.25)',
                    },
                  },
                }}
              >
                <InputLabel>Role</InputLabel>
                <Select
                  name="role"
                  value={formData.role}
                  onChange={handleChange}
                  label="Role"
                  startAdornment={
                    <InputAdornment position="start">
                      <School sx={{ color: 'rgba(66, 165, 245, 0.7)', mr: 0.5 }} />
                    </InputAdornment>
                  }
                >
                  <MenuItem value="student">🎓 Student</MenuItem>
                  <MenuItem value="teacher">👨‍🏫 Teacher</MenuItem>
                </Select>
              </FormControl>
              
              <Button
                type="submit"
                fullWidth
                variant="contained"
                disabled={loading}
                sx={{
                  mt: 2,
                  mb: 2,
                  borderRadius: '18px',
                  padding: { xs: '16px', sm: '20px' },
                  fontSize: { xs: '16px', sm: '19px' },
                  fontWeight: 700,
                  background: 'linear-gradient(135deg, #1976d2 0%, #42a5f5 100%)',
                  boxShadow: `
                    0 12px 35px rgba(25, 118, 210, 0.4),
                    0 8px 20px rgba(0, 0, 0, 0.15),
                    inset 0 3px 0 rgba(255, 255, 255, 0.3)
                  `,
                  transition: 'all 0.6s cubic-bezier(0.23, 1, 0.32, 1)',
                  textShadow: '0 2px 4px rgba(0, 0, 0, 0.3)',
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
                    transition: 'left 0.6s',
                  },
                  '&:hover:not(:disabled)': {
                    background: 'linear-gradient(135deg, #1565c0 0%, #1976d2 100%)',
                    transform: 'perspective(700px) rotateX(-10deg) translateY(-5px) translateZ(15px)',
                    boxShadow: `
                      0 25px 60px rgba(25, 118, 210, 0.5),
                      0 15px 40px rgba(0, 0, 0, 0.2),
                      inset 0 3px 0 rgba(255, 255, 255, 0.4)
                    `,
                    '&::before': {
                      left: '100%',
                    },
                  },
                  '&:active': {
                    transform: 'perspective(700px) rotateX(5deg) translateY(2px)',
                    boxShadow: '0 8px 25px rgba(25, 118, 210, 0.4), 0 4px 12px rgba(0, 0, 0, 0.15)',
                  },
                  '&:disabled': {
                    opacity: 0.7,
                    transform: 'none',
                  },
                }}
              >
                {loading ? (
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                    🔄 Creating Account...
                  </Box>
                ) : (
                  'Create Account ✨'
                )}
              </Button>
            </form>
            
            {/* Divider - SAME BLUE THEME */}
            <Box sx={{ display: 'flex', alignItems: 'center', my: 3, gap: 2 }}>
              <Box
                sx={{
                  flex: 1,
                  height: '1px',
                  background: 'linear-gradient(90deg, transparent, rgba(25, 118, 210, 0.4), transparent)',
                }}
              />
              <Typography
                sx={{
                  fontSize: '0.9rem',
                  color: 'rgba(25, 118, 210, 0.7)',
                  fontWeight: 600,
                }}
              >
                OR
              </Typography>
              <Box
                sx={{
                  flex: 1,
                  height: '1px',
                  background: 'linear-gradient(90deg, transparent, rgba(66, 165, 245, 0.4), transparent)',
                }}
              />
            </Box>
            
            <Button
              fullWidth
              variant="outlined"
              onClick={() => navigate('/login')}
              sx={{
                borderRadius: '16px',
                padding: { xs: '14px', sm: '16px' },
                fontSize: { xs: '15px', sm: '17px' },
                fontWeight: 600,
                border: '2px solid rgba(25, 118, 210, 0.3)',
                color: '#1976d2',
                background: 'rgba(255, 255, 255, 0.85)',
                backdropFilter: 'blur(12px)',
                transition: 'all 0.4s ease',
                boxShadow: '0 8px 20px rgba(0, 0, 0, 0.06), inset 0 1px 0 rgba(255, 255, 255, 0.9)',
                '&:hover': {
                  background: 'rgba(25, 118, 210, 0.06)',
                  border: '2px solid #1976d2',
                  transform: 'perspective(600px) rotateX(-4deg) translateY(-3px)',
                  boxShadow: '0 15px 35px rgba(25, 118, 210, 0.2), 0 8px 25px rgba(0, 0, 0, 0.12)',
                },
              }}
            >
              Already have an account? Sign In 🚀
            </Button>
          </Paper>
        </Box>
      </Container>
    </Box>
  );
};

export default Register;
