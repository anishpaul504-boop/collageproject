import React from 'react'
import { Link } from 'react-router-dom'
import { Box, Button, Typography, Paper } from '@mui/material'
import { Home as HomeIcon, Search as SearchIcon, Event as EventIcon, ArrowBack } from '@mui/icons/material'

function NotFound() {
  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '60vh', textAlign: 'center', px: 3 }}>
      <Paper elevation={3} sx={{ p: { xs: 4, md: 6 }, borderRadius: 3, maxWidth: 400, width: '100%' }}>
        <Box sx={{ color: 'primary.main', mb: 3, display: 'inline-flex', p: 2, borderRadius: '50%', bgcolor: 'primary.light' }}>
          <SearchIcon fontSize={48} />
        </Box>
        <Typography variant="h2" fontWeight={800} gutterBottom>
          404
        </Typography>
        <Typography variant="h5" fontWeight={600} gutterBottom>
          Page Not Found
        </Typography>
        <Typography variant="body1" color="text.secondary" paragraph sx={{ mb: 4 }}>
          Sorry, we couldn't find the page you're looking for. It might have been moved,
          doesn't exist, or you may have typed the URL incorrectly.
        </Typography>
        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2, justifyContent: 'center' }}>
          <Button
            component={Link}
            to="/"
            variant="contained"
            size="large"
            startIcon={<HomeIcon />}
            sx={{ px: 4 }}
          >
            Go Home
          </Button>
          <Button
            component={Link}
            to="/events"
            variant="outlined"
            size="large"
            startIcon={<EventIcon />}
            sx={{ px: 4 }}
          >
            Browse Events
          </Button>
        </Box>
        <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mt: 3 }}>
          Or use the navigation menu above to find what you need.
        </Typography>
      </Paper>
    </Box>
  )
}

export default NotFound