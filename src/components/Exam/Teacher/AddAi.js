import React, { useState, useEffect } from 'react';
import axios from 'axios';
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
  Fade,
  Container,
  CircularProgress
} from '@mui/material';
import { 
  SmartToy, 
  PlayArrow, 
  CalendarMonth, 
  Add, 
  Topic,
  School,
  Person,
  Speed
} from '@mui/icons-material';
import CreateAgentForm from './CreateAgentForm';

const agentThemes = [
  {
    name: 'Ocean Blue',
    primary: '#1565c0',
    secondary: '#64b5f6',
    gradient: 'linear-gradient(135deg, #1565c0 0%, #64b5f6 100%)',
    shadow: 'rgba(21, 101, 192, 0.2)',
    accent: '#e3f2fd',
    dark: '#0d47a1'
  },
  {
    name: 'Forest Green',
    primary: '#2e7d32',
    secondary: '#66bb6a',
    gradient: 'linear-gradient(135deg, #2e7d32 0%, #66bb6a 100%)',
    shadow: 'rgba(46, 125, 50, 0.2)',
    accent: '#e8f5e8',
    dark: '#1b5e20'
  },
  {
    name: 'Sunset Orange',
    primary: '#f57c00',
    secondary: '#ffb74d',
    gradient: 'linear-gradient(135deg, #f57c00 0%, #ffb74d 100%)',
    shadow: 'rgba(245, 124, 0, 0.2)',
    accent: '#fff3e0',
    dark: '#e65100'
  },
  {
    name: 'Royal Purple',
    primary: '#7b1fa2',
    secondary: '#ba68c8',
    gradient: 'linear-gradient(135deg, #7b1fa2 0%, #ba68c8 100%)',
    shadow: 'rgba(123, 31, 162, 0.2)',
    accent: '#f3e5f5',
    dark: '#4a148c'
  },
  {
    name: 'Rose Pink',
    primary: '#c2185b',
    secondary: '#f06292',
    gradient: 'linear-gradient(135deg, #c2185b 0%, #f06292 100%)',
    shadow: 'rgba(194, 24, 91, 0.2)',
    accent: '#fce4ec',
    dark: '#880e4f'
  },
  {
    name: 'Teal',
    primary: '#00695c',
    secondary: '#4db6ac',
    gradient: 'linear-gradient(135deg, #00695c 0%, #4db6ac 100%)',
    shadow: 'rgba(0, 105, 92, 0.2)',
    accent: '#e0f2f1',
    dark: '#004d40'
  }
];

const AIAgentsDashboard = ({ onStartAgent }) => {
  const [agents, setAgents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [activatingAgent, setActivatingAgent] = useState(null);
  const [showCreateForm, setShowCreateForm] = useState(false);

  useEffect(() => {
    fetchAgents();
  }, []);

  const fetchAgents = async () => {
    setLoading(true);
    setError('');
    try {
      const response = await axios.get(`${process.env.REACT_APP_BACKEND_URL || 'http://localhost:5002'}/agent-instructions`);
      if (response.data.success) {
        setAgents(response.data.instructions);
      } else {
        setError('Failed to fetch agents');
      }
    } catch (e) {
      console.error('Fetch error:', e);
      setError('Failed to fetch agents');
    }
    setLoading(false);
  };

  const handleActivateAgent = async (agentTitle) => {
    setActivatingAgent(agentTitle);
    try {
      const activateResponse = await axios.post(`${process.env.REACT_APP_BACKEND_URL || 'http://localhost:5002'}/activate-agent/${agentTitle}`);
      
      if (activateResponse.data.success) {
        console.log('Agent activated successfully:', activateResponse.data.agent);
        onStartAgent(agentTitle);
      } else {
        setError('Failed to activate agent');
      }
    } catch (error) {
      console.error('Error activating agent:', error);
      setError('Failed to activate agent');
    } finally {
      setActivatingAgent(null);
    }
  };

  const handleAgentCreated = (newAgent) => {
    setAgents([...agents, newAgent]);
    fetchAgents();
  };

  if (loading) {
    return (
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Box textAlign="center" py={6}>
          <CircularProgress size={48} sx={{ mb: 2 }} />
          <Typography variant="h5" fontWeight={700} sx={{ mb: 1 }}>
            Loading AI Teaching Agents...
          </Typography>
          <Typography color="text.secondary">
            Preparing your personalized tutors
          </Typography>
        </Box>
      </Container>
    );
  }

  if (error) {
    return (
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Alert severity="error" sx={{ borderRadius: 4 }}>
          <Typography variant="h6" sx={{ fontWeight: 600, mb: 0.5 }}>
            Connection Error
          </Typography>
          {error}
        </Alert>
      </Container>
    );
  }

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Fade in timeout={700}>
        <Paper elevation={0} sx={{ p: 4, mb: 4, borderRadius: 4, background: 'linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%)' }}>
          <Box display="flex" justifyContent="space-between" alignItems="center">
            <Box>
              <Typography variant="h4" fontWeight={800} mb={0.5}>
                AI Teaching Agents
              </Typography>
              <Typography color="text.secondary" sx={{ fontSize: '1.1rem' }}>
                Personalized Socratic tutors • {agents.length} agents ready
              </Typography>
            </Box>
            <Button
              variant="contained"
              size="large"
              startIcon={<Add />}
              onClick={() => setShowCreateForm(true)}
              sx={{
                borderRadius: 3,
                px: 3,
                py: 1.5,
                fontWeight: 700,
                textTransform: 'none',
                background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                boxShadow: '0 8px 32px rgba(102, 126, 234, 0.3)',
                '&:hover': {
                  boxShadow: '0 12px 48px rgba(102, 126, 234, 0.4)',
                  transform: 'translateY(-2px)',
                }
              }}
            >
              Create New Agent
            </Button>
          </Box>
        </Paper>
      </Fade>
      
      {agents.length === 0 ? (
        <Fade in timeout={1000}>
          <Paper elevation={0} sx={{ p: 6, borderRadius: 4, textAlign: 'center' }}>
            <School sx={{ fontSize: 64, color: 'text.secondary', mb: 2 }} />
            <Typography variant="h5" fontWeight={600} mb={1}>
              No Teaching Agents Yet
            </Typography>
            <Typography color="text.secondary" sx={{ mb: 3 }}>
              Create your first AI tutor to get started with personalized learning
            </Typography>
            <Button
              variant="contained"
              size="large"
              startIcon={<Add />}
              onClick={() => setShowCreateForm(true)}
              sx={{ borderRadius: 3, px: 4 }}
            >
              Create Your First Agent
            </Button>
          </Paper>
        </Fade>
      ) : (
        <Grid container spacing={3}>
          {agents.map((agent, idx) => {
            const theme = agentThemes[idx % agentThemes.length];
            const isActivating = activatingAgent === agent.title;
            const isCustomAgent = agent.customAgent;
            
            return (
              <Fade in timeout={1000 + idx * 200} key={agent.title}>
                <Grid item xs={12} sm={6} lg={4}>
                  <Card elevation={0} sx={{
                    borderRadius: 4,
                    background: 'rgba(255,255,255,0.98)',
                    border: `1.5px solid ${theme.accent}`,
                    boxShadow: `0 12px 40px ${theme.shadow}`,
                    transition: 'all 0.4s ease',
                    cursor: 'pointer',
                    opacity: isActivating ? 0.7 : 1,
                    transform: isActivating ? 'scale(0.98)' : 'scale(1)',
                    '&:hover': {
                      boxShadow: `0 20px 60px ${theme.shadow}`,
                      border: `1.5px solid ${theme.primary}`,
                      transform: 'translateY(-4px) scale(1.02)'
                    }
                  }}>
                    <CardContent sx={{ p: 3 }}>
                      <Box display="flex" alignItems="center" mb={2}>
                        <Box
                          sx={{
                            width: 52,
                            height: 52,
                            borderRadius: 3,
                            background: theme.gradient,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            mr: 2,
                            boxShadow: `0 4px 16px ${theme.shadow}`
                          }}
                        >
                          <SmartToy sx={{ color: 'white', fontSize: 26 }} />
                        </Box>
                        <Box flex={1}>
                          <Typography 
                            variant="h6"
                            sx={{ 
                              fontWeight: 700, 
                              color: theme.primary, 
                              mb: 0.2,
                              lineHeight: 1.2
                            }}
                          >
                            {agent.title}
                          </Typography>
                          <Typography 
                            variant="caption"
                            sx={{ 
                              color: theme.secondary, 
                              fontWeight: 600,
                              textTransform: 'uppercase',
                              letterSpacing: 0.5
                            }}
                          >
                            {isCustomAgent ? 'Custom Tutor' : 'Standard Agent'}
                          </Typography>
                        </Box>
                      </Box>

                      {agent.topics && agent.topics.length > 0 && (
                        <Box sx={{ mb: 2 }}>
                          <Typography variant="body2" sx={{ 
                            fontWeight: 600, 
                            color: theme.dark, 
                            mb: 1,
                            display: 'flex',
                            alignItems: 'center',
                            gap: 0.5
                          }}>
                            <Topic sx={{ fontSize: 16 }} />
                            Topics ({agent.topics.length})
                          </Typography>
                          <Box display="flex" flexWrap="wrap" gap={0.5}>
                            {agent.topics.slice(0, 3).map((topic, topicIdx) => (
                              <Chip
                                key={topicIdx}
                                label={topic}
                                size="small"
                                sx={{
                                  background: theme.accent,
                                  color: theme.primary,
                                  fontWeight: 600,
                                  fontSize: '0.75rem'
                                }}
                              />
                            ))}
                            {agent.topics.length > 3 && (
                              <Chip
                                label={`+${agent.topics.length - 3} more`}
                                size="small"
                                sx={{
                                  background: theme.primary,
                                  color: 'white',
                                  fontWeight: 600,
                                  fontSize: '0.75rem'
                                }}
                              />
                            )}
                          </Box>
                        </Box>
                      )}

                      {agent.description && (
                        <Box sx={{ mb: 2 }}>
                          <Typography variant="body2" sx={{ 
                            color: theme.dark,
                            fontSize: '0.85rem',
                            lineHeight: 1.4,
                            display: '-webkit-box',
                            WebkitLineClamp: 3,
                            WebkitBoxOrient: 'vertical',
                            overflow: 'hidden'
                          }}>
                            {agent.description}
                          </Typography>
                        </Box>
                      )}
                      
                      <Box sx={{ mb: 3, display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                        {agent.difficulty && (
                          <Chip 
                            icon={<Speed sx={{ fontSize: 16 }} />}
                            label={agent.difficulty}
                            size="small"
                            sx={{
                              background: '#ff9800',
                              color: 'white',
                              fontWeight: 600,
                            }}
                          />
                        )}
                        {agent.teacherName && (
                          <Chip 
                            icon={<Person sx={{ fontSize: 16 }} />}
                            label={agent.teacherName}
                            size="small"
                            sx={{
                              background: theme.gradient,
                              color: 'white',
                              fontWeight: 600,
                            }}
                          />
                        )}
                        <Chip 
                          icon={<CalendarMonth sx={{ fontSize: 16 }} />}
                          label={agent.updatedAt ? new Date(agent.updatedAt).toLocaleDateString() : 'Recent'}
                          size="small"
                          sx={{
                            background: theme.accent,
                            color: theme.primary,
                            fontWeight: 600,
                          }}
                        />
                      </Box>
                      
                      <Button
                        variant="contained"
                        fullWidth
                        onClick={() => handleActivateAgent(agent.title)}
                        disabled={isActivating}
                        startIcon={isActivating ? <CircularProgress size={20} color="inherit" /> : <PlayArrow />}
                        sx={{
                          borderRadius: 3,
                          py: 1.5,
                          fontWeight: 700,
                          textTransform: 'none',
                          fontSize: '0.95rem',
                          background: theme.gradient,
                          boxShadow: `0 6px 20px ${theme.shadow}`,
                          '&:hover': {
                            boxShadow: `0 8px 28px ${theme.shadow}`,
                            background: theme.gradient,
                            transform: 'translateY(-1px)'
                          },
                          '&:disabled': {
                            background: theme.gradient,
                            opacity: 0.7
                          }
                        }}
                      >
                        {isActivating ? 'Activating Agent...' : 'Start Learning Session'}
                      </Button>
                    </CardContent>
                  </Card>
                </Grid>
              </Fade>
            );
          })}
        </Grid>
      )}

      <CreateAgentForm
        open={showCreateForm}
        onClose={() => setShowCreateForm(false)}
        onAgentCreated={handleAgentCreated}
      />
    </Container>
  );
};

export default AIAgentsDashboard;
