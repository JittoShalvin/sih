import React, { useState } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
  Box,
  Typography,
  Alert,
  Grid
} from '@mui/material';
import { School } from '@mui/icons-material';

const CreateAgentForm = ({ open, onClose, onAgentCreated }) => {
  const [formData, setFormData] = useState({
    title: '',
    description: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async () => {
    if (!formData.title.trim() || !formData.description.trim()) {
      setError('Agent name and description are required');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const response = await fetch(`${process.env.REACT_APP_BACKEND_URL || 'http://localhost:5002'}/create-custom-agent`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData)
      });

      const result = await response.json();
      
      if (result.success) {
        onAgentCreated(result.agent);
        onClose();
        setFormData({
          title: '',
          description: ''
        });
      } else {
        setError(result.error || 'Failed to create agent');
      }
    } catch (err) {
      setError('Network error occurred');
    }
    
    setLoading(false);
  };

  const resetForm = () => {
    setFormData({
      title: '',
      description: ''
    });
    setError('');
  };

  const handleClose = () => {
    resetForm();
    onClose();
  };

  return (
    <Dialog open={open} onClose={handleClose} maxWidth="md" fullWidth>
      <DialogTitle>
        <Box display="flex" alignItems="center" gap={1}>
          <School color="primary" />
          <Typography variant="h6">Create Custom Teaching Agent</Typography>
        </Box>
      </DialogTitle>
      
      <DialogContent>
        {error && (
          <Alert severity="error" sx={{ mb: 2 }}>
            {error}
          </Alert>
        )}

        <Grid container spacing={2}>
          <Grid item xs={12}>
            <TextField
              fullWidth
              label="Agent Name"
              value={formData.title}
              onChange={(e) => setFormData({...formData, title: e.target.value})}
              placeholder="e.g., Math Tutor, Science Explorer, History Helper"
              sx={{ mb: 2 }}
              required
            />
          </Grid>

          <Grid item xs={12}>
            <TextField
              fullWidth
              multiline
              rows={6}
              label="Teaching Instructions & Personality"
              value={formData.description}
              onChange={(e) => setFormData({...formData, description: e.target.value})}
              placeholder="Describe how this agent should teach and behave. For example: 'You are an enthusiastic math teacher who uses the Socratic method to guide students through algebra concepts. Ask questions like: What do you think happens when...? Always encourage students to discover answers themselves.'"
              sx={{ mb: 2 }}
              required
              helperText="Write detailed instructions on how your agent should teach, what subjects it covers, and its personality."
            />
          </Grid>
        </Grid>

        <Alert severity="info" sx={{ mt: 2 }}>
          <Typography variant="body2">
            <strong>Tip:</strong> Include specific subjects, teaching style (Socratic method recommended), and example questions your agent should ask students.
          </Typography>
        </Alert>
      </DialogContent>

      <DialogActions sx={{ p: 3 }}>
        <Button onClick={handleClose} color="inherit">
          Cancel
        </Button>
        <Button
          onClick={handleSubmit}
          variant="contained"
          disabled={loading || !formData.title.trim() || !formData.description.trim()}
          startIcon={loading ? null : <School />}
        >
          {loading ? 'Creating Agent...' : 'Create Teaching Agent'}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default CreateAgentForm;
