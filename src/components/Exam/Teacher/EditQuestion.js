import React, { useState, useEffect } from 'react';
import {
  Paper,
  TextField,
  Button,
  Typography,
  Box,
  Alert,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
} from '@mui/material';
import { Add, Delete, Close } from '@mui/icons-material';
import { questionAPI } from '../../../services/api';

const EditQuestion = ({ questionId, open, onClose, onQuestionUpdated }) => {
  const [formData, setFormData] = useState({
    title: '',
    question: '',
    subject: '',
    marks: 1,
  });
  const [options, setOptions] = useState([
    { text: '', isCorrect: false },
    { text: '', isCorrect: false },
  ]);
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [fetchLoading, setFetchLoading] = useState(false);

  useEffect(() => {
    if (open && questionId) {
      fetchQuestion();
    }
  }, [open, questionId]);

  const fetchQuestion = async () => {
    setFetchLoading(true);
    try {
      const response = await questionAPI.getQuestionById(questionId);
      const question = response.data;
      
      setFormData({
        title: question.title,
        question: question.question,
        subject: question.subject,
        marks: question.marks,
      });
      setOptions(question.options);
    } catch (error) {
      setMessage('Failed to fetch question details');
    } finally {
      setFetchLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleOptionChange = (index, value) => {
    const newOptions = [...options];
    newOptions[index].text = value;
    setOptions(newOptions);
  };

  const handleCorrectAnswer = (index) => {
    const newOptions = options.map((option, i) => ({
      ...option,
      isCorrect: i === index,
    }));
    setOptions(newOptions);
  };

  const addOption = () => {
    setOptions([...options, { text: '', isCorrect: false }]);
  };

  const removeOption = (index) => {
    if (options.length > 2) {
      setOptions(options.filter((_, i) => i !== index));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');

    try {
      const questionData = {
        ...formData,
        options: options.filter(option => option.text.trim() !== ''),
      };

      // Validate at least one correct answer
      if (!questionData.options.some(option => option.isCorrect)) {
        setMessage('Please select at least one correct answer');
        setLoading(false);
        return;
      }

      await questionAPI.updateQuestion(questionId, questionData);
      setMessage('Question updated successfully!');
      
      if (onQuestionUpdated) {
        onQuestionUpdated();
      }
      
      setTimeout(() => {
        onClose();
      }, 1500);
    } catch (error) {
      setMessage(error.response?.data?.message || 'Failed to update question');
    } finally {
      setLoading(false);
    }
  };

  const handleClose = () => {
    setMessage('');
    onClose();
  };

  if (fetchLoading) {
    return (
      <Dialog open={open} onClose={handleClose} maxWidth="md" fullWidth>
        <DialogContent>
          <Typography>Loading question details...</Typography>
        </DialogContent>
      </Dialog>
    );
  }

  return (
    <Dialog open={open} onClose={handleClose} maxWidth="md" fullWidth>
      <DialogTitle>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          Edit Question
          <IconButton onClick={handleClose}>
            <Close />
          </IconButton>
        </Box>
      </DialogTitle>
      
      <DialogContent>
        {message && (
          <Alert 
            severity={message.includes('successfully') ? 'success' : 'error'} 
            sx={{ mb: 2 }}
          >
            {message}
          </Alert>
        )}
        
        <form onSubmit={handleSubmit}>
          <TextField
            fullWidth
            label="Question Title"
            name="title"
            value={formData.title}
            onChange={handleChange}
            margin="normal"
            required
          />
          
          <TextField
            fullWidth
            label="Question"
            name="question"
            value={formData.question}
            onChange={handleChange}
            margin="normal"
            multiline
            rows={3}
            required
          />
          
          <Box sx={{ display: 'flex', gap: 2, mt: 2 }}>
            <TextField
              label="Subject"
              name="subject"
              value={formData.subject}
              onChange={handleChange}
              required
              sx={{ flex: 1 }}
            />
            
            <TextField
              label="Marks"
              name="marks"
              type="number"
              value={formData.marks}
              onChange={handleChange}
              required
              sx={{ width: 120 }}
              inputProps={{ min: 1 }}
            />
          </Box>
          
          <Typography variant="h6" sx={{ mt: 3, mb: 2 }}>
            Options
          </Typography>
          
          {options.map((option, index) => (
            <Box key={index} sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
              <TextField
                fullWidth
                label={`Option ${index + 1}`}
                value={option.text}
                onChange={(e) => handleOptionChange(index, e.target.value)}
                required
              />
              
              <Button
                variant={option.isCorrect ? 'contained' : 'outlined'}
                color="success"
                onClick={() => handleCorrectAnswer(index)}
                size="small"
              >
                {option.isCorrect ? 'Correct' : 'Mark Correct'}
              </Button>
              
              {options.length > 2 && (
                <IconButton onClick={() => removeOption(index)} color="error">
                  <Delete />
                </IconButton>
              )}
            </Box>
          ))}
          
          <Button
            startIcon={<Add />}
            onClick={addOption}
            sx={{ mb: 2 }}
          >
            Add Option
          </Button>
        </form>
      </DialogContent>
      
      <DialogActions>
        <Button onClick={handleClose}>Cancel</Button>
        <Button
          onClick={handleSubmit}
          variant="contained"
          disabled={loading}
        >
          {loading ? 'Updating...' : 'Update Question'}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default EditQuestion;
