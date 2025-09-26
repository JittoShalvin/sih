import React, { useState, useEffect } from 'react';
import {
  Paper,
  Typography,
  List,
  ListItem,
  ListItemText,
  Chip,
  Box,
  Divider,
  Alert,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
} from '@mui/material';
import { Edit, Delete, Warning } from '@mui/icons-material';
import { questionAPI } from '../../../services/api';
import EditQuestion from './EditQuestion';

const QuestionList = ({ refresh }) => {
  const [questions, setQuestions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [editQuestionId, setEditQuestionId] = useState(null);
  const [deleteDialog, setDeleteDialog] = useState({ open: false, question: null });
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    fetchQuestions();
  }, [refresh]);

  const fetchQuestions = async () => {
    try {
      const response = await questionAPI.getAllQuestions();
      setQuestions(response.data);
    } catch (error) {
      setError('Failed to fetch questions');
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (questionId) => {
    setEditQuestionId(questionId);
  };

  const handleCloseEdit = () => {
    setEditQuestionId(null);
  };

  const handleQuestionUpdated = () => {
    fetchQuestions(); // Refresh the list
  };

  const handleDeleteClick = (question) => {
    setDeleteDialog({ open: true, question });
  };

  const handleDeleteConfirm = async () => {
    if (!deleteDialog.question) return;
    
    setDeleting(true);
    try {
      await questionAPI.deleteQuestion(deleteDialog.question._id);
      setQuestions(questions.filter(q => q._id !== deleteDialog.question._id));
      setDeleteDialog({ open: false, question: null });
    } catch (error) {
      setError(error.response?.data?.message || 'Failed to delete question');
    } finally {
      setDeleting(false);
    }
  };

  const handleDeleteCancel = () => {
    setDeleteDialog({ open: false, question: null });
  };

  if (loading) return <Typography>Loading questions...</Typography>;

  return (
    <>
      <Paper elevation={3} sx={{ p: 3 }}>
        <Typography variant="h5" gutterBottom>
          My Questions ({questions.length})
        </Typography>
        
        {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
        
        {questions.length === 0 ? (
          <Typography color="text.secondary">
            No questions added yet. Add your first question above!
          </Typography>
        ) : (
          <List>
            {questions.map((question, index) => (
              <div key={question._id}>
                <ListItem alignItems="flex-start">
                  <ListItemText
                    primary={
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                        <Typography variant="h6">
                          {question.title}
                        </Typography>
                        <Chip 
                          label={question.subject} 
                          color="primary" 
                          size="small" 
                        />
                        <Chip 
                          label={`${question.marks} marks`} 
                          color="secondary" 
                          size="small" 
                        />
                      </Box>
                    }
                    secondary={
                      <Box>
                        <Typography variant="body1" sx={{ mb: 1 }}>
                          {question.question}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          Options:
                        </Typography>
                        {question.options.map((option, optIndex) => (
                          <Typography 
                            key={optIndex}
                            variant="body2" 
                            sx={{ 
                              ml: 2, 
                              color: option.isCorrect ? 'success.main' : 'text.secondary',
                              fontWeight: option.isCorrect ? 'bold' : 'normal'
                            }}
                          >
                            {optIndex + 1}. {option.text} 
                            {option.isCorrect && ' ✓'}
                          </Typography>
                        ))}
                      </Box>
                    }
                  />
                  
                  <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                    <IconButton
                      color="primary"
                      onClick={() => handleEdit(question._id)}
                      title="Edit Question"
                    >
                      <Edit />
                    </IconButton>
                    
                    <IconButton
                      color="error"
                      onClick={() => handleDeleteClick(question)}
                      title="Delete Question"
                    >
                      <Delete />
                    </IconButton>
                  </Box>
                </ListItem>
                {index < questions.length - 1 && <Divider />}
              </div>
            ))}
          </List>
        )}
      </Paper>

      {/* Edit Question Dialog */}
      <EditQuestion
        questionId={editQuestionId}
        open={!!editQuestionId}
        onClose={handleCloseEdit}
        onQuestionUpdated={handleQuestionUpdated}
      />

      {/* Delete Confirmation Dialog */}
      <Dialog
        open={deleteDialog.open}
        onClose={handleDeleteCancel}
      >
        <DialogTitle sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
          <Warning color="warning" />
          Confirm Delete
        </DialogTitle>
        <DialogContent>
          <Typography>
            Are you sure you want to delete the question "{deleteDialog.question?.title}"?
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
            This action cannot be undone. If students have already answered this question, 
            deletion will be prevented.
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleDeleteCancel}>
            Cancel
          </Button>
          <Button 
            onClick={handleDeleteConfirm}
            color="error"
            variant="contained"
            disabled={deleting}
          >
            {deleting ? 'Deleting...' : 'Delete'}
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
};

export default QuestionList;
