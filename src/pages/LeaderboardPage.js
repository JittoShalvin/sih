import React from 'react';
import {
  Container,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Avatar,
  Chip,
  Box,
} from '@mui/material';
import { EmojiEvents, TrendingUp, Star } from '@mui/icons-material';
import EnhancedNavbar from '../components/Layout/EnhancedNavbar';

const LeaderboardPage = () => {
  // Mock leaderboard data
  const leaderboardData = [
    { rank: 1, name: 'Alice Johnson', score: 950, badge: 'Gold' },
    { rank: 2, name: 'Bob Smith', score: 920, badge: 'Silver' },
    { rank: 3, name: 'Charlie Brown', score: 890, badge: 'Bronze' },
    { rank: 4, name: 'Diana Prince', score: 860, badge: 'Star' },
    { rank: 5, name: 'Eve Wilson', score: 830, badge: 'Rising' },
  ];

  const getBadgeColor = (badge) => {
    switch (badge) {
      case 'Gold': return 'warning';
      case 'Silver': return 'default';
      case 'Bronze': return 'error';
      case 'Star': return 'secondary';
      default: return 'primary';
    }
  };

  return (
    <div style={{ height: '100vh', display: 'flex', flexDirection: 'column' }}>
      <EnhancedNavbar />
      <Container maxWidth={false} sx={{ flex: 1, py: 2 }}>
        <Box sx={{ textAlign: 'center', mb: 4 }}>
          <EmojiEvents sx={{ fontSize: 60, color: 'warning.main', mb: 2 }} />
          <Typography variant="h4" gutterBottom>
            Leaderboard
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Top performers across all subjects
          </Typography>
        </Box>

        <Paper>
          <TableContainer>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>Rank</TableCell>
                  <TableCell>Student</TableCell>
                  <TableCell align="right">Score</TableCell>
                  <TableCell align="center">Badge</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {leaderboardData.map((student) => (
                  <TableRow key={student.rank}>
                    <TableCell>
                      <Box sx={{ display: 'flex', alignItems: 'center' }}>
                        {student.rank <= 3 && (
                          <EmojiEvents 
                            sx={{ 
                              mr: 1, 
                              color: student.rank === 1 ? 'warning.main' : 
                                     student.rank === 2 ? 'grey.500' : 'error.main'
                            }} 
                          />
                        )}
                        #{student.rank}
                      </Box>
                    </TableCell>
                    <TableCell>
                      <Box sx={{ display: 'flex', alignItems: 'center' }}>
                        <Avatar sx={{ mr: 2, bgcolor: 'primary.main' }}>
                          {student.name.charAt(0)}
                        </Avatar>
                        {student.name}
                      </Box>
                    </TableCell>
                    <TableCell align="right">
                      <Typography variant="h6" color="primary">
                        {student.score}
                      </Typography>
                    </TableCell>
                    <TableCell align="center">
                      <Chip 
                        label={student.badge} 
                        color={getBadgeColor(student.badge)}
                        size="small"
                      />
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        </Paper>
      </Container>
    </div>
  );
};

export default LeaderboardPage;
