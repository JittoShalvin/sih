import React, { useState } from 'react';
import {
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
  Chip,
  IconButton,
} from '@mui/material';
import { Add, Delete } from '@mui/icons-material';
import { questionAPI } from '../../../services/api';

const AddQuestion = ({ onQuestionAdded }) => {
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

      await questionAPI.addQuestion(questionData);
      setMessage('Question added successfully!');
      
      // Reset form
      setFormData({
        title: '',
        question: '',
        subject: '',
        marks: 1,
      });
      setOptions([
        { text: '', isCorrect: false },
        { text: '', isCorrect: false },
      ]);

      if (onQuestionAdded) {
        onQuestionAdded();
      }
    } catch (error) {
      setMessage(error.response?.data?.message || 'Failed to add question');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Paper elevation={3} sx={{ p: 3, mb: 3 }}>
      <Typography variant="h5" gutterBottom>
        Add New Question
      </Typography>
      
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
        
        <Box sx={{ display: 'flex', justifyContent: 'flex-end' }}>
          <Button
            type="submit"
            variant="contained"
            disabled={loading}
            size="large"
          >
            {loading ? 'Adding Question...' : 'Add Question'}
          </Button>
        </Box>
      </form>
    </Paper>
  );
};

export default AddQuestion;
