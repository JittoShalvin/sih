import React, { useState, useEffect } from 'react';
import {
  AppBar,
  Toolbar,
  Typography,
  Button,
  Box,
  IconButton,
  Menu,
  MenuItem,
  Avatar,
  Drawer,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Divider,
  useMediaQuery,
  useTheme,
  Badge,
  Tooltip,
  Fab,
  Chip,
  Paper,
  Switch,
  alpha,
  Slide,
  useScrollTrigger,
  Collapse,
  ListItemButton,
  Stack,
  LinearProgress,
  Container,
  Zoom,
} from '@mui/material';
import {
  Menu as MenuIcon,
  School,
  Quiz,
  Assessment,
  Add,
  List as ListIcon,
  BarChart,
  Logout,
  Dashboard,
  Chat,
  Mic,
  MicOff,
  SmartToy,
  Psychology,
  EmojiEvents,
  SportsEsports,
  KeyboardArrowDown,
  KeyboardArrowUp,
  Close,
  Star,
  LocalFireDepartment,
  KeyboardArrowRight,
  ExpandLess,
  ExpandMore,
} from '@mui/icons-material';
import { useAuth } from '../../context/AuthContext';
import { useNavigate, useLocation } from 'react-router-dom';

const EnhancedNavbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  
  // Enhanced scroll trigger with more options
  const trigger = useScrollTrigger({
    disableHysteresis: true,
    threshold: 0,
  });

  // Scroll progress indicator
  const [scrollProgress, setScrollProgress] = useState(0);
  
  const [anchorEl, setAnchorEl] = useState(null);
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);
  const [voiceActive, setVoiceActive] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [expandedSections, setExpandedSections] = useState({
    dashboard: true,
    exams: true,
    games: true,
    ai: true,
  });

  // Mock user stats
  const userStats = {
    streak: 7,
    rank: 3,
    pendingExams: 2,
    achievements: 8,
    studyTime: 24,
  };

  // Enhanced scroll listener for progress indicator
  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollTop;
      const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const scroll = `${totalScroll / windowHeight}`;
      
      setScrollProgress(totalScroll / windowHeight * 100);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleProfileMenuOpen = (event) => setAnchorEl(event.currentTarget);
  const handleProfileMenuClose = () => setAnchorEl(null);
  const handleMobileDrawerToggle = () => setMobileDrawerOpen(!mobileDrawerOpen);
  const toggleVoiceAssistant = () => setVoiceActive(!voiceActive);
  const toggleChat = () => setChatOpen(!chatOpen);
  const toggleSound = () => setSoundEnabled(!soundEnabled);

  const handleLogout = () => {
    logout();
    navigate('/login');
    handleProfileMenuClose();
  };

  const toggleSectionExpansion = (section) => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev[section]
    }));
  };

  const getNavigationSections = () => {
    const sections = {
      dashboard: [],
      exams: [],
      games: [],
      ai: []
    };

    sections.dashboard.push({
      text: 'Dashboard',
      icon: <Dashboard />,
      path: user?.role === 'teacher' ? '/teacher-dashboard' : '/student-dashboard',
      tab: 0,
      description: 'Overview & analytics',
      badge: userStats.pendingExams > 0 ? userStats.pendingExams : null,
      color: 'primary'
    });

    if (user?.role === 'teacher') {
      sections.exams.push(
        {
          text: 'Add Questions',
          icon: <Add />,
          path: '/teacher-dashboard',
          tab: 0,
          description: 'Create new questions',
          color: 'success'
        },
        {
          text: 'Manage Questions',
          icon: <ListIcon />,
          path: '/teacher-dashboard',
          tab: 1,
          description: 'Edit question bank',
          color: 'info'
        },
        {
          text: 'Student Results',
          icon: <BarChart />,
          path: '/teacher-dashboard',
          tab: 2,
          description: 'Performance analytics',
          color: 'warning'
        },
      );
    } else if (user?.role === 'student') {
      sections.exams.push(
        {
          text: 'Available Exams',
          icon: <Quiz />,
          path: '/student-dashboard',
          tab: 0,
          description: 'Take assessments',
          badge: userStats.pendingExams,
          color: 'primary'
        },
        {
          text: 'My Results',
          icon: <Assessment />,
          path: '/student-dashboard',
          tab: 2,
          description: 'View performance',
          color: 'success'
        }
      );
    }

    sections.games.push(
      {
        text: 'Study Games',
        icon: <SportsEsports />,
        path: '/games',
        tab: 0,
        description: 'Interactive learning',
        color: 'success'
      },
      {
        text: 'Leaderboard',
        icon: <EmojiEvents />,
        path: '/leaderboard',
        tab: 0,
        description: 'Top performers',
        badge: `#${userStats.rank}`,
        color: 'warning'
      }
    );

    sections.ai.push(
      {
        text: 'Add Agent Instruction',
        icon: <Add />,
        path: '/addai',
        tab: 1,
        description: 'Configure AI',
        color: 'info'
      },
      {
        text: 'AI Tutor',
        icon: <Psychology />,
        path: '/ai-tutor',
        tab: 0,
        description: 'Personal assistant',
        color: 'secondary'
      }
    );

    return sections;
  };

  const handleNavigation = (path, tab) => {
    navigate(path);
    localStorage.setItem('dashboardTab', tab.toString());
    setMobileDrawerOpen(false);
  };

  const navigationSections = getNavigationSections();

  // Enhanced AI features with better styling
  const aiFeatures = (
    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
      <Tooltip title="AI Chatbot Assistant" arrow placement="bottom">
        <IconButton
          color="inherit"
          onClick={toggleChat}
          sx={{
            bgcolor: chatOpen ? alpha(theme.palette.common.white, 0.15) : 'transparent',
            borderRadius: 2,
            transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
            '&:hover': {
              bgcolor: alpha(theme.palette.common.white, 0.1),
              transform: 'scale(1.1) translateY(-2px)',
              boxShadow: '0 8px 25px rgba(0,0,0,0.15)',
            },
            position: 'relative',
          }}
        >
          <Badge 
            color="success" 
            variant="dot" 
            invisible={!chatOpen}
            sx={{
              '& .MuiBadge-dot': {
                animation: chatOpen ? 'pulse 2s infinite' : 'none',
                boxShadow: '0 0 10px currentColor',
              }
            }}
          >
            <SmartToy />
          </Badge>
        </IconButton>
      </Tooltip>
    </Box>
  );

  // Enhanced mobile drawer with better design
  const drawer = (
    <Box sx={{ width: 340, height: '100%', overflow: 'hidden' }} role="presentation">
      {/* Enhanced Header with Gradient & Animations */}
      <Paper 
        elevation={0}
        sx={{ 
          p: 3, 
          background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.primary.dark} 50%, #764ba2 100%)`,
          color: 'white',
          position: 'relative',
          overflow: 'hidden',
          '&::before': {
            content: '""',
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: `
              radial-gradient(circle at 20% 80%, rgba(255,255,255,0.1) 0%, transparent 50%),
              radial-gradient(circle at 80% 20%, rgba(255,255,255,0.08) 0%, transparent 50%)
            `,
          },
          '&::after': {
            content: '""',
            position: 'absolute',
            top: -50,
            right: -50,
            width: 100,
            height: 100,
            background: 'rgba(255,255,255,0.05)',
            borderRadius: '50%',
            animation: 'float 6s ease-in-out infinite',
          }
        }}
      >
        <Box sx={{ position: 'relative', zIndex: 1 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', mb: 2.5 }}>
            <Avatar 
              sx={{ 
                width: 64, 
                height: 64, 
                bgcolor: 'secondary.main',
                mr: 2,
                boxShadow: '0 12px 40px rgba(0,0,0,0.4)',
                border: '3px solid rgba(255,255,255,0.2)',
                fontSize: '1.8rem',
                fontWeight: 'bold',
                animation: 'float 4s ease-in-out infinite',
                background: 'linear-gradient(45deg, #ff6b6b, #4ecdc4)',
              }}
            >
              {user?.name?.charAt(0).toUpperCase()}
            </Avatar>
            <Box sx={{ flex: 1 }}>
              <Typography variant="h6" fontWeight="bold" sx={{ mb: 0.5, textShadow: '2px 2px 4px rgba(0,0,0,0.3)' }}>
                {user?.name}
              </Typography>
              <Chip 
                size="small" 
                label={user?.role === 'teacher' ? '👨‍🏫 Teacher' : '👨‍🎓 Student'}
                sx={{ 
                  bgcolor: 'rgba(255,255,255,0.2)', 
                  color: 'white',
                  fontWeight: 'bold',
                  backdropFilter: 'blur(10px)',
                  border: '1px solid rgba(255,255,255,0.1)',
                  textShadow: '1px 1px 2px rgba(0,0,0,0.3)'
                }}
              />
            </Box>
          </Box>
          
          {/* Enhanced Quick Stats with Hover Effects */}
          <Stack direction="row" spacing={1.5} sx={{ mb: 2.5 }}>
            <Box sx={{ 
              flex: 1, 
              p: 2,
              borderRadius: 3,
              bgcolor: 'rgba(255,255,255,0.15)', 
              backdropFilter: 'blur(20px)',
              border: '1px solid rgba(255,255,255,0.2)',
              textAlign: 'center',
              transition: 'all 0.3s ease',
              cursor: 'pointer',
              '&:hover': {
                transform: 'translateY(-4px)',
                bgcolor: 'rgba(255,255,255,0.2)',
                boxShadow: '0 10px 30px rgba(0,0,0,0.2)',
              }
            }}>
              <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 0.5, mb: 0.5 }}>
                <LocalFireDepartment sx={{ color: 'orange', fontSize: 20, filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.3))' }} />
                <Typography variant="h5" fontWeight="bold" sx={{ textShadow: '2px 2px 4px rgba(0,0,0,0.3)' }}>
                  {userStats.streak}
                </Typography>
              </Box>
              <Typography variant="caption" sx={{ opacity: 0.9, fontWeight: 'medium' }}>Day Streak</Typography>
            </Box>
            
            <Box sx={{ 
              flex: 1, 
              p: 2,
              borderRadius: 3,
              bgcolor: 'rgba(255,255,255,0.15)', 
              backdropFilter: 'blur(20px)',
              border: '1px solid rgba(255,255,255,0.2)',
              textAlign: 'center',
              transition: 'all 0.3s ease',
              cursor: 'pointer',
              '&:hover': {
                transform: 'translateY(-4px)',
                bgcolor: 'rgba(255,255,255,0.2)',
                boxShadow: '0 10px 30px rgba(0,0,0,0.2)',
              }
            }}>
              <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 0.5, mb: 0.5 }}>
                <Star sx={{ color: 'gold', fontSize: 20, filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.3))' }} />
                <Typography variant="h5" fontWeight="bold" sx={{ textShadow: '2px 2px 4px rgba(0,0,0,0.3)' }}>
                  #{userStats.rank}
                </Typography>
              </Box>
              <Typography variant="caption" sx={{ opacity: 0.9, fontWeight: 'medium' }}>Rank</Typography>
            </Box>
          </Stack>

          {/* Enhanced Progress Bar */}
          <Box>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
              <Typography variant="caption" sx={{ opacity: 0.9, fontWeight: 'medium' }}>Weekly Progress</Typography>
              <Typography variant="caption" sx={{ opacity: 0.9, fontWeight: 'bold' }}>
                {Math.round((userStats.studyTime / 30) * 100)}%
              </Typography>
            </Box>
            <LinearProgress 
              variant="determinate" 
              value={(userStats.studyTime / 30) * 100} 
              sx={{
                height: 8,
                borderRadius: 4,
                bgcolor: 'rgba(255,255,255,0.2)',
                '& .MuiLinearProgress-bar': {
                  borderRadius: 4,
                  background: 'linear-gradient(90deg, #4ecdc4, #44a08d)',
                  boxShadow: '0 0 10px rgba(78, 205, 196, 0.5)',
                }
              }}
            />
          </Box>
        </Box>
      </Paper>
      
      {/* Enhanced Navigation Sections with Smooth Scrolling */}
      <Box sx={{ 
        height: 'calc(100% - 280px)', 
        overflow: 'auto', 
        p: 1,
        // Custom scrollbar styling
        '&::-webkit-scrollbar': {
          width: 6,
        },
        '&::-webkit-scrollbar-track': {
          background: alpha(theme.palette.primary.main, 0.1),
          borderRadius: 3,
        },
        '&::-webkit-scrollbar-thumb': {
          background: alpha(theme.palette.primary.main, 0.3),
          borderRadius: 3,
          '&:hover': {
            background: alpha(theme.palette.primary.main, 0.5),
          }
        }
      }}>
        {Object.entries(navigationSections).map(([sectionKey, items]) => {
          if (items.length === 0) return null;
          
          const sectionIcons = {
            dashboard: '📊',
            exams: '📝',
            games: '🎮',
            ai: '🤖'
          };

          const sectionColors = {
            dashboard: theme.palette.primary.main,
            exams: theme.palette.success.main,
            games: theme.palette.warning.main,
            ai: theme.palette.secondary.main
          };

          return (
            <Box key={sectionKey} sx={{ mb: 1.5 }}>
              <ListItemButton
                onClick={() => toggleSectionExpansion(sectionKey)}
                sx={{ 
                  borderRadius: 3,
                  mb: 1,
                  bgcolor: alpha(sectionColors[sectionKey], 0.08),
                  backdropFilter: 'blur(10px)',
                  transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                  '&:hover': { 
                    bgcolor: alpha(sectionColors[sectionKey], 0.15),
                    transform: 'translateX(8px) scale(1.02)',
                    boxShadow: `0 8px 25px ${alpha(sectionColors[sectionKey], 0.2)}`,
                  },
                  border: `1px solid ${alpha(sectionColors[sectionKey], 0.2)}`
                }}
              >
                <ListItemIcon sx={{ minWidth: 45 }}>
                  <Typography fontSize="1.4rem" sx={{ filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.2))' }}>
                    {sectionIcons[sectionKey]}
                  </Typography>
                </ListItemIcon>
                <ListItemText 
                  primary={sectionKey.charAt(0).toUpperCase() + sectionKey.slice(1)}
                  primaryTypographyProps={{ 
                    fontWeight: 'bold', 
                    fontSize: '1rem',
                    color: sectionColors[sectionKey],
                    textShadow: '1px 1px 2px rgba(0,0,0,0.1)'
                  }}
                />
                <Box sx={{ 
                  transform: expandedSections[sectionKey] ? 'rotate(180deg)' : 'rotate(0deg)',
                  transition: 'transform 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                  filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.2))'
                }}>
                  <KeyboardArrowDown sx={{ color: sectionColors[sectionKey] }} />
                </Box>
              </ListItemButton>
              
              <Collapse in={expandedSections[sectionKey]} timeout={400} unmountOnExit>
                <List dense sx={{ pl: 1 }}>
                  {items.map((item, index) => (
                    <Zoom
                      key={item.text}
                      in={expandedSections[sectionKey]}
                      timeout={300 + index * 100}
                    >
                      <ListItemButton 
                        onClick={() => handleNavigation(item.path, item.tab)}
                        selected={location.pathname === item.path}
                        sx={{
                          borderRadius: 3,
                          mb: 0.8,
                          mx: 1,
                          transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                          '&.Mui-selected': {
                            bgcolor: alpha(theme.palette.primary.main, 0.2),
                            borderLeft: `4px solid ${theme.palette.primary.main}`,
                            transform: 'translateX(8px)',
                            boxShadow: `0 4px 15px ${alpha(theme.palette.primary.main, 0.3)}`,
                          },
                          '&:hover': {
                            bgcolor: alpha(theme.palette.primary.main, 0.1),
                            transform: 'translateX(4px) scale(1.02)',
                            boxShadow: '0 4px 15px rgba(0,0,0,0.1)',
                          }
                        }}
                      >
                        <ListItemIcon 
                          sx={{ 
                            color: `${item.color}.main`,
                            minWidth: 40,
                            '& svg': {
                              fontSize: '1.3rem',
                              filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.2))',
                            }
                          }}
                        >
                          {item.icon}
                        </ListItemIcon>
                        <ListItemText 
                          primary={item.text}
                          secondary={item.description}
                          primaryTypographyProps={{ 
                            fontSize: '0.9rem', 
                            fontWeight: 'medium',
                            textShadow: '1px 1px 2px rgba(0,0,0,0.1)'
                          }}
                          secondaryTypographyProps={{ 
                            fontSize: '0.75rem',
                            color: 'text.secondary'
                          }}
                        />
                        {item.badge && (
                          <Chip 
                            size="small" 
                            label={item.badge} 
                            color={item.color}
                            sx={{ 
                              height: 22, 
                              fontSize: '0.7rem', 
                              fontWeight: 'bold',
                              boxShadow: '0 2px 8px rgba(0,0,0,0.15)',
                              backdropFilter: 'blur(10px)'
                            }}
                          />
                        )}
                      </ListItemButton>
                    </Zoom>
                  ))}
                </List>
              </Collapse>
            </Box>
          );
        })}

        <Divider sx={{ my: 3, bgcolor: alpha(theme.palette.primary.main, 0.2) }} />

        {/* Enhanced AI Controls */}
        <Typography 
          variant="overline" 
          sx={{ 
            px: 2, 
            color: 'text.secondary', 
            fontWeight: 'bold',
            fontSize: '0.8rem',
            textShadow: '1px 1px 2px rgba(0,0,0,0.1)'
          }}
        >
          🎛️ Smart Controls
        </Typography>
        <List dense sx={{ px: 1 }}>
          <ListItem sx={{ 
            borderRadius: 3, 
            mb: 1.5,
            bgcolor: alpha(theme.palette.primary.main, 0.05),
            border: `1px solid ${alpha(theme.palette.primary.main, 0.15)}`,
            transition: 'all 0.3s ease',
            '&:hover': {
              bgcolor: alpha(theme.palette.primary.main, 0.1),
              transform: 'scale(1.02)',
              boxShadow: '0 4px 15px rgba(0,0,0,0.1)',
            }
          }}>
            <ListItemIcon>
              <SmartToy sx={{ color: 'primary.main', filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.2))' }} />
            </ListItemIcon>
            <ListItemText 
              primary="Chatbot" 
              secondary="AI assistance"
              primaryTypographyProps={{ fontWeight: 'medium', textShadow: '1px 1px 2px rgba(0,0,0,0.1)' }}
            />
            <Switch
              checked={chatOpen}
              onChange={toggleChat}
              size="small"
              color="primary"
              sx={{
                '& .MuiSwitch-thumb': {
                  boxShadow: '0 4px 8px rgba(0,0,0,0.2)',
                }
              }}
            />
          </ListItem>
          
          <ListItem sx={{ 
            borderRadius: 3, 
            mb: 1.5,
            bgcolor: alpha(theme.palette.error.main, 0.05),
            border: `1px solid ${alpha(theme.palette.error.main, 0.15)}`,
            transition: 'all 0.3s ease',
            '&:hover': {
              bgcolor: alpha(theme.palette.error.main, 0.1),
              transform: 'scale(1.02)',
              boxShadow: '0 4px 15px rgba(0,0,0,0.1)',
            }
          }}>
            <ListItemIcon>
              {voiceActive ? 
                <Mic sx={{ 
                  color: 'error.main', 
                  animation: 'pulse 2s infinite',
                  filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.2))'
                }} /> : 
                <MicOff sx={{ 
                  color: 'text.secondary',
                  filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.2))'
                }} />
              }
            </ListItemIcon>
            <ListItemText 
              primary="Voice Assistant" 
              secondary={voiceActive ? "Listening..." : "Tap to activate"}
              primaryTypographyProps={{ fontWeight: 'medium', textShadow: '1px 1px 2px rgba(0,0,0,0.1)' }}
            />
            <Switch
              checked={voiceActive}
              onChange={toggleVoiceAssistant}
              size="small"
              color="error"
              sx={{
                '& .MuiSwitch-thumb': {
                  boxShadow: '0 4px 8px rgba(0,0,0,0.2)',
                }
              }}
            />
          </ListItem>
        </List>
        
        <Divider sx={{ my: 3, bgcolor: alpha(theme.palette.primary.main, 0.2) }} />
        
        <List sx={{ px: 1 }}>
          <ListItemButton 
            onClick={handleLogout}
            sx={{
              borderRadius: 3,
              color: 'error.main',
              transition: 'all 0.3s ease',
              '&:hover': {
                bgcolor: alpha(theme.palette.error.main, 0.1),
                transform: 'scale(1.02)',
                boxShadow: '0 4px 15px rgba(0,0,0,0.1)',
              }
            }}
          >
            <ListItemIcon>
              <Logout sx={{ color: 'error.main', filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.2))' }} />
            </ListItemIcon>
            <ListItemText 
              primary="Logout" 
              primaryTypographyProps={{ fontWeight: 'medium', textShadow: '1px 1px 2px rgba(0,0,0,0.1)' }}
            />
          </ListItemButton>
        </List>
      </Box>
    </Box>
  );

  return (
    <>
      {/* Enhanced AppBar with scroll behavior and progress indicator */}
      <Slide appear={false} direction="down" in={!trigger}>
        <AppBar 
          position="fixed" 
          elevation={trigger ? 12 : 2}
          sx={{
            backdropFilter: 'blur(30px)',
            bgcolor: trigger 
              ? alpha(theme.palette.primary.main, 0.85)
              : alpha(theme.palette.primary.main, 0.95),
            transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
            borderBottom: `1px solid ${alpha(theme.palette.primary.light, 0.2)}`,
            background: trigger 
              ? `linear-gradient(135deg, ${alpha(theme.palette.primary.main, 0.9)} 0%, ${alpha(theme.palette.primary.dark, 0.9)} 100%)`
              : `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.primary.dark} 100%)`,
            zIndex: theme.zIndex.drawer + 1,
          }}
        >
          {/* Scroll Progress Indicator */}
          <LinearProgress
            variant="determinate"
            value={scrollProgress}
            sx={{
              position: 'absolute',
              bottom: 0,
              left: 0,
              right: 0,
              height: 3,
              bgcolor: 'transparent',
              '& .MuiLinearProgress-bar': {
                bgcolor: '#4ecdc4',
                boxShadow: '0 0 10px rgba(78, 205, 196, 0.6)',
              }
            }}
          />
          
          <Container maxWidth="xl">
            <Toolbar sx={{ 
              minHeight: { xs: 64, sm: 72 },
              px: { xs: 1, sm: 2 }
            }}>
              {/* Enhanced Mobile menu button */}
              {isMobile && (
                <IconButton
                  color="inherit"
                  edge="start"
                  onClick={handleMobileDrawerToggle}
                  sx={{ 
                    mr: 2,
                    borderRadius: 2,
                    transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                    '&:hover': {
                      bgcolor: alpha(theme.palette.common.white, 0.1),
                      transform: 'scale(1.1) rotate(90deg)',
                      boxShadow: '0 8px 25px rgba(0,0,0,0.15)',
                    }
                  }}
                >
                  <MenuIcon />
                </IconButton>
              )}

              {/* Enhanced Logo/Brand */}
              <Box sx={{ display: 'flex', alignItems: 'center', flexGrow: 1 }}>
                <School sx={{ 
                  mr: 2, 
                  fontSize: 36,
                  filter: 'drop-shadow(0 4px 8px rgba(0,0,0,0.3))',
                  animation: 'float 4s ease-in-out infinite',
                }} />
                <Box>
                  <Typography 
                    variant="h5" 
                    component="div" 
                    fontWeight="bold"
                    sx={{
                      textShadow: '2px 2px 4px rgba(0,0,0,0.3)',
                      background: 'linear-gradient(45deg, #ffffff 30%, #e3f2fd 90%)',
                      backgroundClip: 'text',
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent',
                    }}
                  >
                    Smart Exam Portal
                  </Typography>
                  {!isMobile && (
                    <Typography 
                      variant="body2" 
                      sx={{ 
                        opacity: 0.9,
                        fontSize: '0.8rem',
                        fontWeight: 'medium',
                        letterSpacing: '1px',
                        textShadow: '1px 1px 2px rgba(0,0,0,0.3)',
                        background: 'linear-gradient(45deg, #4ecdc4 30%, #44a08d 90%)',
                        backgroundClip: 'text',
                        WebkitBackgroundClip: 'text',
                        WebkitTextFillColor: 'transparent',
                      }}
                    >
                      🤖 AI-Powered Learning Experience
                    </Typography>
                  )}
                </Box>
              </Box>

              {/* Enhanced Desktop Navigation */}
              {!isMobile && (
                <Box sx={{ display: 'flex', gap: 0.5, mr: 3 }}>
                  <Button
                    color="inherit"
                    startIcon={<Dashboard />}
                    onClick={() => handleNavigation(
                      user?.role === 'teacher' ? '/teacher-dashboard' : '/student-dashboard', 
                      0
                    )}
                    sx={{
                      borderRadius: 4,
                      textTransform: 'none',
                      fontWeight: 'medium',
                      px: 3,
                      py: 1.5,
                      bgcolor: (location.pathname.includes('dashboard')) 
                        ? alpha(theme.palette.common.white, 0.2) 
                        : 'transparent',
                      transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                      backdropFilter: 'blur(10px)',
                      border: '1px solid rgba(255,255,255,0.1)',
                      textShadow: '1px 1px 2px rgba(0,0,0,0.3)',
                      '&:hover': {
                        bgcolor: alpha(theme.palette.common.white, 0.15),
                        transform: 'translateY(-3px) scale(1.05)',
                        boxShadow: '0 12px 30px rgba(0,0,0,0.2)',
                        border: '1px solid rgba(255,255,255,0.2)',
                      }
                    }}
                  >
                    Dashboard
                  </Button>

                  {user?.role === 'student' && (
                    <Button
                      color="inherit"
                      startIcon={<Quiz />}
                      endIcon={userStats.pendingExams > 0 && (
                        <Chip 
                          size="small" 
                          label={userStats.pendingExams} 
                          color="error"
                          sx={{ 
                            height: 18, 
                            fontSize: '0.7rem',
                            boxShadow: '0 4px 8px rgba(0,0,0,0.3)',
                            animation: 'pulse 2s infinite'
                          }}
                        />
                      )}
                      onClick={() => handleNavigation('/student-dashboard', 0)}
                      sx={{
                        borderRadius: 4,
                        textTransform: 'none',
                        fontWeight: 'medium',
                        px: 3,
                        py: 1.5,
                        bgcolor: location.pathname === '/student-dashboard' 
                          ? alpha(theme.palette.common.white, 0.2) 
                          : 'transparent',
                        transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                        backdropFilter: 'blur(10px)',
                        border: '1px solid rgba(255,255,255,0.1)',
                        textShadow: '1px 1px 2px rgba(0,0,0,0.3)',
                        '&:hover': {
                          bgcolor: alpha(theme.palette.common.white, 0.15),
                          transform: 'translateY(-3px) scale(1.05)',
                          boxShadow: '0 12px 30px rgba(0,0,0,0.2)',
                          border: '1px solid rgba(255,255,255,0.2)',
                        }
                      }}
                    >
                      Exams
                    </Button>
                  )}

                  <Button
                    color="inherit"
                    startIcon={<SportsEsports />}
                    onClick={() => handleNavigation('/games', 0)}
                    sx={{
                      borderRadius: 4,
                      textTransform: 'none',
                      fontWeight: 'medium',
                      px: 3,
                      py: 1.5,
                      bgcolor: location.pathname === '/games' 
                        ? alpha(theme.palette.common.white, 0.2) 
                        : 'transparent',
                      transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                      backdropFilter: 'blur(10px)',
                      border: '1px solid rgba(255,255,255,0.1)',
                      textShadow: '1px 1px 2px rgba(0,0,0,0.3)',
                      '&:hover': {
                        bgcolor: alpha(theme.palette.common.white, 0.15),
                        transform: 'translateY(-3px) scale(1.05)',
                        boxShadow: '0 12px 30px rgba(0,0,0,0.2)',
                        border: '1px solid rgba(255,255,255,0.2)',
                      }
                    }}
                  >
                    Games
                  </Button>

                  <Button
                    color="inherit"
                    startIcon={<Psychology />}
                    onClick={() => handleNavigation('/ai-tutor', 0)}
                    sx={{
                      borderRadius: 4,
                      textTransform: 'none',
                      fontWeight: 'medium',
                      px: 3,
                      py: 1.5,
                      bgcolor: location.pathname === '/ai-tutor' 
                        ? alpha(theme.palette.common.white, 0.2) 
                        : 'transparent',
                      transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                      backdropFilter: 'blur(10px)',
                      border: '1px solid rgba(255,255,255,0.1)',
                      textShadow: '1px 1px 2px rgba(0,0,0,0.3)',
                      '&:hover': {
                        bgcolor: alpha(theme.palette.common.white, 0.15),
                        transform: 'translateY(-3px) scale(1.05)',
                        boxShadow: '0 12px 30px rgba(0,0,0,0.2)',
                        border: '1px solid rgba(255,255,255,0.2)',
                      }
                    }}
                  >
                    AI Tutor
                  </Button>
                </Box>
              )}

              {/* Enhanced AI Features */}
              

              {/* Enhanced User Profile Menu */}
              <Box sx={{ ml: 2 }}>
                <Tooltip title="Profile Menu" arrow placement="bottom">
                  <IconButton
                    onClick={handleProfileMenuOpen}
                    color="inherit"
                    sx={{
                      borderRadius: 2,
                      transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
                      '&:hover': {
                        bgcolor: alpha(theme.palette.common.white, 0.1),
                        transform: 'scale(1.1) translateY(-2px)',
                        boxShadow: '0 8px 25px rgba(0,0,0,0.2)',
                      }
                    }}
                  >
                    <Avatar sx={{ 
                      width: 40, 
                      height: 40, 
                      bgcolor: 'secondary.main',
                      fontWeight: 'bold',
                      boxShadow: '0 6px 20px rgba(0,0,0,0.25)',
                      background: 'linear-gradient(45deg, #ff6b6b, #4ecdc4)',
                      border: '2px solid rgba(255,255,255,0.2)',
                      fontSize: '1.1rem'
                    }}>
                      {user?.name?.charAt(0).toUpperCase()}
                    </Avatar>
                  </IconButton>
                </Tooltip>
                
                <Menu
                  anchorEl={anchorEl}
                  open={Boolean(anchorEl)}
                  onClose={handleProfileMenuClose}
                  anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
                  transformOrigin={{ vertical: 'top', horizontal: 'right' }}
                  PaperProps={{
                    elevation: 12,
                    sx: {
                      mt: 1.5,
                      borderRadius: 3,
                      minWidth: 260,
                      overflow: 'hidden',
                      backdropFilter: 'blur(20px)',
                      bgcolor: alpha(theme.palette.background.paper, 0.95),
                      border: '1px solid rgba(255,255,255,0.1)',
                    }
                  }}
                >
                  <MenuItem disabled sx={{ py: 2.5, px: 3 }}>
                    <Box>
                      <Typography variant="body1" fontWeight="bold" sx={{ textShadow: '1px 1px 2px rgba(0,0,0,0.1)' }}>
                        {user?.name}
                      </Typography>
                      <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                        {user?.email}
                      </Typography>
                      <Chip 
                        size="small" 
                        label={user?.role}
                        color="primary"
                        sx={{ 
                          textTransform: 'capitalize',
                          fontWeight: 'bold',
                          boxShadow: '0 2px 8px rgba(0,0,0,0.15)',
                        }}
                      />
                    </Box>
                  </MenuItem>
                  <Divider sx={{ bgcolor: alpha(theme.palette.primary.main, 0.1) }} />
                  <MenuItem 
                    onClick={handleLogout} 
                    sx={{ 
                      color: 'error.main',
                      py: 1.5,
                      px: 3,
                      transition: 'all 0.3s ease',
                      '&:hover': { 
                        bgcolor: alpha(theme.palette.error.main, 0.1),
                        transform: 'scale(1.02)',
                      }
                    }}
                  >
                    <ListItemIcon>
                      <Logout fontSize="small" sx={{ color: 'error.main', filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.2))' }} />
                    </ListItemIcon>
                    <Typography fontWeight="medium">Logout</Typography>
                  </MenuItem>
                </Menu>
              </Box>
            </Toolbar>
          </Container>
        </AppBar>
      </Slide>

      {/* Add top padding to prevent content from being hidden behind fixed navbar */}
      <Box sx={{ height: { xs: 64, sm: 72 } }} />

      {/* Enhanced Mobile Drawer */}
      <Drawer
        anchor="left"
        open={mobileDrawerOpen}
        onClose={handleMobileDrawerToggle}
        ModalProps={{ keepMounted: true }}
        PaperProps={{
          sx: {
            backgroundImage: 'none',
            bgcolor: 'background.default',
            boxShadow: '0 20px 60px rgba(0,0,0,0.3)',
          }
        }}
      >
        {drawer}
      </Drawer>

      {/* Enhanced Floating Chatbot Button (Mobile) */}
      {isMobile && (
        <Fab
          color="secondary"
          sx={{
            position: 'fixed',
            bottom: 24,
            right: 24,
            zIndex: 1000,
            background: 'linear-gradient(45deg, #ff6b6b, #4ecdc4)',
            boxShadow: '0 12px 40px rgba(0,0,0,0.3)',
            transition: 'all 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
            animation: 'float 4s ease-in-out infinite',
            '&:hover': {
              transform: 'scale(1.15) translateY(-4px)',
              boxShadow: '0 16px 50px rgba(0,0,0,0.4)',
            }
          }}
          onClick={toggleChat}
        >
          <Badge 
            color="success" 
            variant="dot" 
            invisible={!chatOpen}
            sx={{
              '& .MuiBadge-dot': {
                animation: 'pulse 2s infinite',
                boxShadow: '0 0 10px currentColor',
              }
            }}
          >
            <Chat sx={{ fontSize: 28 }} />
          </Badge>
        </Fab>
      )}

      {/* Enhanced Chat Widget */}
      {chatOpen && (
        <Paper
          elevation={16}
          sx={{
            position: 'fixed',
            bottom: isMobile ? 100 : 24,
            right: 24,
            width: isMobile ? 'calc(100vw - 48px)' : 380,
            height: 480,
            borderRadius: 4,
            overflow: 'hidden',
            zIndex: 1200,
            display: 'flex',
            flexDirection: 'column',
            border: `1px solid ${alpha(theme.palette.primary.main, 0.2)}`,
            backdropFilter: 'blur(30px)',
            bgcolor: alpha(theme.palette.background.paper, 0.95),
            animation: 'slideUp 0.4s cubic-bezier(0.4, 0, 0.2, 1)',
            boxShadow: '0 20px 60px rgba(0,0,0,0.3)',
            '@media (max-width: 600px)': {
              width: 'calc(100vw - 32px)',
              right: 16,
              bottom: 80,
            }
          }}
        >
          <Box sx={{ 
            p: 3, 
            background: `linear-gradient(135deg, ${theme.palette.primary.main} 0%, ${theme.palette.primary.dark} 50%, #764ba2 100%)`,
            color: 'white',
            display: 'flex',
            alignItems: 'center',
            gap: 2,
            position: 'relative',
            '&::before': {
              content: '""',
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              background: 'radial-gradient(circle at 80% 20%, rgba(255,255,255,0.1) 0%, transparent 50%)',
            }
          }}>
            <Avatar sx={{ 
              bgcolor: 'secondary.main', 
              width: 36, 
              height: 36,
              background: 'linear-gradient(45deg, #ff6b6b, #4ecdc4)',
              boxShadow: '0 4px 15px rgba(0,0,0,0.3)',
              zIndex: 1
            }}>
              <SmartToy />
            </Avatar>

          </Box>

        </Paper>
      )}

      {/* Enhanced Global Scrollbar Styles */}
      <style jsx global>{`
        /* Custom scrollbar for the entire page */
        ::-webkit-scrollbar {
          width: 12px;
          height: 12px;
        }

        ::-webkit-scrollbar-track {
          background: linear-gradient(135deg, rgba(102, 126, 234, 0.1) 0%, rgba(118, 75, 162, 0.1) 100%);
          border-radius: 6px;
        }

        ::-webkit-scrollbar-thumb {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          border-radius: 6px;
          border: 2px solid rgba(255, 255, 255, 0.1);
          transition: all 0.3s ease;
        }

        ::-webkit-scrollbar-thumb:hover {
          background: linear-gradient(135deg, #5a6fd8 0%, #6a4190 100%);
          box-shadow: 0 0 10px rgba(102, 126, 234, 0.5);
        }

        ::-webkit-scrollbar-corner {
          background: rgba(102, 126, 234, 0.1);
        }

        /* Firefox scrollbar */
        html {
          scrollbar-width: thin;
          scrollbar-color: #667eea rgba(102, 126, 234, 0.1);
        }

        /* Enhanced animations */
        @keyframes pulse {
          0%, 100% { transform: scale(1); opacity: 1; }
          50% { transform: scale(1.15); opacity: 0.7; }
        }
        
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-8px); }
        }
        
        @keyframes slideUp {
          from { 
            opacity: 0; 
            transform: translateY(30px) scale(0.9); 
          }
          to { 
            opacity: 1; 
            transform: translateY(0) scale(1); 
          }
        }

        /* Smooth scrolling */
        html {
          scroll-behavior: smooth;
        }

        /* Enhanced focus styles for accessibility */
        button:focus-visible,
        [role="button"]:focus-visible {
          outline: 2px solid #4ecdc4;
          outline-offset: 2px;
        }
      `}</style>
    </>
  );
};

export default EnhancedNavbar;
