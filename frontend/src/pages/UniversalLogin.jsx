

import React, { useState, useEffect } from 'react';
import { useNavigate, useSearchParams, Link as RouterLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
  Container,
  Paper,
  TextField,
  Button,
  Typography,
  Box,
  Alert,
  InputAdornment,
  IconButton,
  Chip,
  Fade,
  CircularProgress,
  Link,
  Divider,
} from '@mui/material';
import {
  Visibility,
  VisibilityOff,
  Email,
  Lock,
  School,
  AdminPanelSettings,
  ArrowForward,
  PersonAdd,
} from '@mui/icons-material';

const UniversalLogin = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const redirect = searchParams.get('redirect');

  // If already logged in, redirect
  useEffect(() => {
    if (isAuthenticated) {
      navigate('/dashboard');
    }
  }, [isAuthenticated, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await login(email, password);
      
      // ✅ Auto-redirect based on role (FIXED)
      const role = response.user.role;
      
      if (['ADMIN', 'SUPER_ADMIN', 'TEACHER'].includes(role)) {
        navigate(redirect || '/admin/dashboard');  // Admin dashboard
      } else if (role === 'STUDENT') {
        navigate(redirect || '/dashboard');  // Student dashboard
      } else {
        navigate(redirect || '/dashboard');  // Default dashboard for STAFF
      }
    } catch (err) {
      setError(err.response?.data?.detail || 'Invalid email or password. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  // Determine UI theme based on email domain
  const isAdminEmail = email.includes('admin') || email.includes('teacher');

  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        background: isAdminEmail
          ? 'linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #334155 100%)'
          : 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        transition: 'background 0.5s ease',
      }}
    >
      <Container maxWidth="sm">
        <Fade in timeout={800}>
          <Paper elevation={24} sx={{ p: 5, borderRadius: 4 }}>
            {/* Logo & Header */}
            <Box textAlign="center" mb={4}>
              <Box
                sx={{
                  display: 'inline-flex',
                  p: 2,
                  borderRadius: '50%',
                  backgroundColor: isAdminEmail ? '#1e293b' : '#667eea22',
                  transition: 'all 0.3s ease',
                  mb: 2,
                }}
              >
                {isAdminEmail ? (
                  <AdminPanelSettings sx={{ fontSize: 56, color: '#3b82f6' }} />
                ) : (
                  <School sx={{ fontSize: 56, color: '#667eea' }} />
                )}
              </Box>
              
              <Typography variant="h4" fontWeight="bold" gutterBottom>
                Welcome Back
              </Typography>
              
              <Typography variant="h6" color="text.secondary" gutterBottom>
                University Automation Hub
              </Typography>
              
              <Chip
                label={isAdminEmail ? 'Admin/Teacher Portal' : 'Student/Staff Portal'}
                color={isAdminEmail ? 'primary' : 'secondary'}
                size="small"
                sx={{ mt: 1 }}
              />
            </Box>

            {/* Error Alert */}
            {error && (
              <Alert severity="error" sx={{ mb: 3 }} onClose={() => setError('')}>
                {error}
              </Alert>
            )}

            {/* Login Form */}
            <form onSubmit={handleSubmit}>
              <TextField
                fullWidth
                label="Email Address"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                margin="normal"
                required
                autoFocus
                autoComplete="email"
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <Email color="action" />
                    </InputAdornment>
                  ),
                }}
                sx={{ mb: 2 }}
              />

              <TextField
                fullWidth
                label="Password"
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                margin="normal"
                required
                autoComplete="current-password"
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <Lock color="action" />
                    </InputAdornment>
                  ),
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton
                        onClick={() => setShowPassword(!showPassword)}
                        edge="end"
                        tabIndex={-1}
                      >
                        {showPassword ? <VisibilityOff /> : <Visibility />}
                      </IconButton>
                    </InputAdornment>
                  ),
                }}
                sx={{ mb: 1 }}
              />

              {/* Forgot Password Link */}
              <Box textAlign="right" mb={3}>
                <Link
                  component={RouterLink}
                  to="/forgot-password"
                  variant="caption"
                  underline="hover"
                  sx={{ color: isAdminEmail ? '#3b82f6' : '#667eea' }}
                >
                  Forgot Password?
                </Link>
              </Box>

              <Button
                fullWidth
                type="submit"
                variant="contained"
                size="large"
                disabled={loading}
                endIcon={loading ? <CircularProgress size={20} color="inherit" /> : <ArrowForward />}
                sx={{
                  py: 1.5,
                  fontSize: 16,
                  fontWeight: 600,
                  background: isAdminEmail
                    ? 'linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)'
                    : 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                  boxShadow: 4,
                  '&:hover': {
                    boxShadow: 6,
                  },
                }}
              >
                {loading ? 'Signing in...' : 'Sign In'}
              </Button>
            </form>

            {/* Divider */}
            <Divider sx={{ my: 3 }}>
              <Typography variant="caption" color="text.secondary">
                OR
              </Typography>
            </Divider>

            {/* Register Button */}
            <Button
              fullWidth
              component={RouterLink}
              to="/register"
              variant="outlined"
              size="large"
              startIcon={<PersonAdd />}
              sx={{
                py: 1.5,
                fontSize: 16,
                fontWeight: 600,
                borderColor: isAdminEmail ? '#3b82f6' : '#667eea',
                color: isAdminEmail ? '#3b82f6' : '#667eea',
                '&:hover': {
                  borderColor: isAdminEmail ? '#2563eb' : '#5a67d8',
                  backgroundColor: isAdminEmail ? '#eff6ff' : '#f5f3ff',
                },
              }}
            >
              Create New Account
            </Button>

            {/* Helper Text */}
            <Box mt={4} textAlign="center">
              <Typography variant="body2" color="text.secondary" mb={1}>
                Don't have an account?{' '}
                <Link
                  component={RouterLink}
                  to="/register"
                  underline="hover"
                  fontWeight="bold"
                  sx={{ color: isAdminEmail ? '#3b82f6' : '#667eea' }}
                >
                  Sign Up Now
                </Link>
              </Typography>
              {/* <Typography variant="caption" color="text.secondary" display="block" mt={2}>
                Need help? Contact{' '}
                <Link href="mailto:support@uah.edu" underline="hover">
                  support@uah.edu
                </Link>
              </Typography> */}
              <Typography variant="caption" color="text.secondary" display="block" mt={1}>
                © 2026 University Automation Hub. All rights reserved.
              </Typography>
            </Box>

            {/* Quick Login Guide - FOR DEVELOPMENT ONLY */}
            {process.env.NODE_ENV === 'development' && (
              <Box mt={3} p={2} sx={{ backgroundColor: '#f8fafc', borderRadius: 2, border: '1px dashed #cbd5e1' }}>
                <Typography variant="caption" color="text.secondary" fontWeight="bold" display="block" mb={1}>
                  🔧 Dev Mode - Quick Access:
                </Typography>
                <Box display="flex" gap={1} flexWrap="wrap">
                  <Chip
                    label="Super Admin"
                    size="small"
                    color="error"
                    variant="outlined"
                    onClick={() => {
                      setEmail('superadmin@uah.edu');
                      setPassword('admin123');
                    }}
                    sx={{ cursor: 'pointer' }}
                  />
                  {/* <Chip
                    label="Admin"
                    size="small"
                    color="warning"
                    variant="outlined"
                    onClick={() => {
                      setEmail('admin@uah.edu');
                      setPassword('admin123');
                    }}
                    sx={{ cursor: 'pointer' }}
                  /> */}
                  <Chip
                    label="Teacher"
                    size="small"
                    color="info"
                    variant="outlined"
                    onClick={() => {
                      setEmail('teacher@uah.edu');
                      setPassword('teacher123');
                    }}
                    sx={{ cursor: 'pointer' }}
                  />
                  <Chip
                    label="Student"
                    size="small"
                    color="success"
                    variant="outlined"
                    onClick={() => {
                      setEmail('student@uah.edu');
                      setPassword('student123');
                    }}
                    sx={{ cursor: 'pointer' }}
                  />
                  <Chip
                    label="Staff"
                    size="small"
                    variant="outlined"
                    onClick={() => {
                      setEmail('staff@uah.edu');
                      setPassword('staff123');
                    }}
                    sx={{ cursor: 'pointer' }}
                  />
                </Box>
                <Typography variant="caption" color="text.secondary" display="block" mt={1}>
                  Click any chip to auto-fill credentials
                </Typography>
              </Box>
            )}
          </Paper>
        </Fade>
      </Container>
    </Box>
  );
};

export default UniversalLogin;