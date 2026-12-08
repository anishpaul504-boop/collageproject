import React from 'react'
import { CircularProgress, Box, Typography } from '@mui/material'

function LoadingSpinner({ fullScreen = false, size = 40, message = 'Loading...' }) {
  const containerStyle = fullScreen
    ? {
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: 'rgba(248, 250, 252, 0.95)',
        zIndex: 9999,
        backdropFilter: 'blur(4px)'
      }
    : {
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '40px 20px'
      }

  return (
    <Box sx={containerStyle} role="status" aria-live="polite" aria-label={message}>
      <CircularProgress
        size={size}
        thickness={4}
        color="primary"
        sx={{ mb: fullScreen ? 2 : 0 }}
      />
      {message && (
        <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
          {message}
        </Typography>
      )}
    </Box>
  )
}

export default LoadingSpinner