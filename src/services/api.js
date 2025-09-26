import axios from 'axios';

const API_BASE_URL = 'https://teacher-db-be.onrender.com/api';

// Create axios instance
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Auth API calls
export const authAPI = {
  login: (credentials) => api.post('/auth/login', credentials),
  register: (userData) => api.post('/auth/register', userData),
};

// Questions API calls
// Questions API calls - Add these to your existing questionAPI object
export const questionAPI = {
  getAllQuestions: () => api.get('/questions'),
  addQuestion: (questionData) => api.post('/questions', questionData),
  getQuestionsBySubject: (subject) => api.get(`/questions/subject/${subject}`),
  getQuestionById: (id) => api.get(`/questions/${id}`),
  updateQuestion: (id, questionData) => api.put(`/questions/${id}`, questionData),
  deleteQuestion: (id) => api.delete(`/questions/${id}`),
};


// Answers API calls
export const answerAPI = {
  submitAnswer: (answerData) => api.post('/answers', answerData),
  getMyAnswers: () => api.get('/answers/my-answers'),
  getAllAnswers: () => api.get('/answers/all'),
  getResults: () => api.get('/answers/results'),
};

export default api;
