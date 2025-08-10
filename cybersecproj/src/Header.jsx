import React from 'react';
import { AppBar, Toolbar, Typography } from '@mui/material';

export default function Header() {
  return (
    <AppBar position="static" sx={{
      background: 'linear-gradient(90deg, #1976d2 0%, #42a5f5 100%)',
      boxShadow: 3,
      mb: 4
    }}>
      <Toolbar>
        <Typography variant="h6" sx={{ flexGrow: 1, fontWeight: 700, letterSpacing: 2 }}>
          CyberSec Project
        </Typography>
        <Typography variant="body1" sx={{ fontStyle: 'italic', opacity: 0.8 }}>
          Secure Your Future
        </Typography>
      </Toolbar>
    </AppBar>
  );
}
