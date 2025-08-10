import React, { useState } from 'react';
import {
  Container, Box, TextField, Button, Typography, Tabs, Tab, Alert, Paper
} from '@mui/material';

const API_URL = 'https://dummy.api.url/auth';

export default function AuthPage() {
  const [mode, setMode] = useState('signin');
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleTabChange = (e, newValue) => {
    setMode(newValue);
    setForm({ name: '', email: '', password: '', confirmPassword: '' });
    setError('');
    setSuccess('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');
    setLoading(true);

    if (mode === 'signup' && form.password !== form.confirmPassword) {
      setError('Passwords do not match');
      setLoading(false);
      return;
    }

    try {
      const payload = mode === 'signin'
        ? { email: form.email, password: form.password }
        : { name: form.name, email: form.email, password: form.password };

      // Commented out API call for now
      // const response = await fetch(`${API_URL}/${mode}`, {
      //   method: 'POST',
      //   headers: { 'Content-Type': 'application/json' },
      //   body: JSON.stringify(payload)
      // });
      // if (!response.ok) throw new Error('Network response was not ok');

      console.log('Submitting payload:', payload);

      setSuccess(`Successfully ${mode === 'signin' ? 'signed in' : 'signed up'}!`);
    } catch (err) {
      setError('Something went wrong. Please try again.');
    }
    setLoading(false);
  };

  return (
    <Container
      maxWidth="sm"
      sx={{
        py: 0,
        overflow: 'hidden'
      }}
    >
      <Paper
        elevation={6}
        sx={{
          width: '100%',
          maxWidth: 400,
          maxHeight: 600,
          borderRadius: 4,
          p: { xs: 3, sm: 5 },
          background: 'rgba(255,255,255,0.95)',
          boxShadow: '0 8px 32px 0 rgba(31, 38, 135, 0.15)',
          overflow: 'auto'
        }}
      >
        <Tabs
          value={mode}
          onChange={handleTabChange}
          centered
          sx={{
            mb: 2,
            '& .MuiTabs-indicator': { backgroundColor: '#1976d2' }
          }}
        >
          <Tab
            label="Sign In"
            value="signin"
            sx={{
              fontWeight: mode === 'signin' ? 700 : 400,
              color: mode === 'signin' ? '#1976d2' : 'inherit'
            }}
          />
          <Tab
            label="Sign Up"
            value="signup"
            sx={{
              fontWeight: mode === 'signup' ? 700 : 400,
              color: mode === 'signup' ? '#1976d2' : 'inherit'
            }}
          />
        </Tabs>
        <Typography
          variant="h5"
          align="center"
          sx={{
            mt: 1,
            mb: 3,
            fontWeight: 700,
            color: '#1976d2',
            letterSpacing: 1
          }}
        >
          {mode === 'signin' ? 'Sign In' : 'Sign Up'}
        </Typography>
        {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
        {success && <Alert severity="success" sx={{ mb: 2 }}>{success}</Alert>}
        <form onSubmit={handleSubmit}>
          {mode === 'signup' && (
            <TextField
              label="Name"
              name="name"
              value={form.name}
              onChange={handleChange}
              fullWidth
              margin="normal"
              required
              variant="outlined"
              InputProps={{
                sx: { borderRadius: 2 }
              }}
            />
          )}
          <TextField
            label="Email"
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            fullWidth
            margin="normal"
            required
            variant="outlined"
            InputProps={{
              sx: { borderRadius: 2 }
            }}
          />
          <TextField
            label="Password"
            name="password"
            type="password"
            value={form.password}
            onChange={handleChange}
            fullWidth
            margin="normal"
            required
            variant="outlined"
            InputProps={{
              sx: { borderRadius: 2 }
            }}
          />
          {mode === 'signup' && (
            <TextField
              label="Confirm Password"
              name="confirmPassword"
              type="password"
              value={form.confirmPassword}
              onChange={handleChange}
              fullWidth
              margin="normal"
              required
              variant="outlined"
              InputProps={{
                sx: { borderRadius: 2 }
              }}
            />
          )}
          <Button
            type="submit"
            variant="contained"
            color="primary"
            fullWidth
            sx={{
              mt: 3,
              py: 1.5,
              fontWeight: 700,
              fontSize: '1rem',
              borderRadius: 2,
              boxShadow: '0 2px 8px 0 rgba(25, 118, 210, 0.15)'
            }}
            disabled={loading}
          >
            {loading ? 'Please wait...' : (mode === 'signin' ? 'Sign In' : 'Sign Up')}
          </Button>
        </form>
      </Paper>
    </Container>
  );
}
