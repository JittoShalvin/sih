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
} from '@mui/material';
import { answerAPI } from '../../../services/api';

const StudentResults = () => {
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchResults();
  }, []);

  const fetchResults = async () => {
    try {
      const response = await answerAPI.getResults();
      setResults(response.data);
    } catch (error) {
      setError('Failed to fetch results');
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <Typography>Loading results...</Typography>;
  if (error) return <Alert severity="error">{error}</Alert>;

  return (
    <Paper elevation={3} sx={{ p: 3 }}>
      <Typography variant="h5" gutterBottom>
        Student Results
      </Typography>
      
      {results.length === 0 ? (
        <Typography color="text.secondary">
          No student results available yet.
        </Typography>
      ) : (
        <TableContainer>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Student Name</TableCell>
                <TableCell align="right">Total Questions</TableCell>
                <TableCell align="right">Correct Answers</TableCell>
                <TableCell align="right">Total Marks</TableCell>
                <TableCell align="right">Percentage</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {results.map((result) => {
                const percentage = ((result.correctAnswers / result.totalQuestions) * 100).toFixed(1);
                return (
                  <TableRow key={result._id}>
                    <TableCell>{result.studentName}</TableCell>
                    <TableCell align="right">{result.totalQuestions}</TableCell>
                    <TableCell align="right">{result.correctAnswers}</TableCell>
                    <TableCell align="right">{result.totalMarks}</TableCell>
                    <TableCell align="right">
                      <Chip 
                        label={`${percentage}%`}
                        color={percentage >= 70 ? 'success' : percentage >= 50 ? 'warning' : 'error'}
                      />
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </TableContainer>
      )}
    </Paper>
  );
};

export default StudentResults;
