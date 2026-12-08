import React, { useState } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import {
  Box, Container, Grid, Card, CardMedia, CardContent, Typography, Button,
  Chip, Divider, Avatar, IconButton, Paper, List, ListItem, ListItemIcon,
  ListItemText, Backdrop, CircularProgress, Alert, Snackbar
} from '@mui/material'
import {
  CalendarMonth, LocationOn, AccessTime, People, ExpandMore,
  ExpandLess, Share, FavoriteBorder, Favorite, ArrowBack,
  Person, Business, School, Code, MusicNote, Public, VolunteerActivism,
  Star, StarBorder, Edit, Delete, ContentCopy
} from '@mui/icons-material'
import { useEvents } from '../context/EventContext'
import { useAuth } from '../context/AuthContext'
import LoadingSpinner from '../components/LoadingSpinner'

const categoryIcons = {
  Social: <People color="primary" />,
  Career: <Business color="secondary" />,
  Wellness: <FavoriteBorder color="error" />,
  Technology: <Code color="info" />,
  Cultural: <Public color="success" />,
  Academic: <School color="warning" />,
  Entertainment: <MusicNote color="secondary" />,
  Default: <EventIcon color="primary" />
}

const categoryColors = {
  Social: 'primary',
  Career: 'secondary',
  Wellness: 'error',
  Technology: 'info',
  Cultural: 'success',
  Academic: 'warning',
  Entertainment: 'secondary',
  Default: 'primary'
}

function EventDetails() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { getEventById, registerForEvent, isUserRegistered } = useEvents()
  const { user, isAuthenticated, isStudent } = useAuth()
  const [registering, setRegistering] = useState(false)
  const [showShare, setShowShare] = useState(false)
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' })

  const event = getEventById(id)
  const registered = isAuthenticated && isUserRegistered(id, user?.id?.toString() || '1')
  const isFull = event && event.registeredCount >= event.capacity

  if (!event) {
    return (
      <Container maxWidth="lg" sx={{ py: 6, textAlign: 'center' }}>
        <Alert severity="warning" sx={{ mb: 3, maxWidth: 500, mx: 'auto' }}>
          Event not found. It may have been removed or the link is invalid.
        </Alert>
        <Button component={Link} to="/events" variant="contained" startIcon={<ArrowBack />}>
          Browse Events
        </Button>
      </Container>
    )
  }

  const Icon = categoryIcons[event.category] ? categoryIcons[event.category].type : EventIcon
  const color = categoryColors[event.category] || 'primary'

  const handleRegister = async () => {
    if (!isAuthenticated) {
      setSnackbar({ open: true, message: 'Please log in to register for events', severity: 'warning' })
      return
    }
    setRegistering(true)
    try {
      const result = registerForEvent(event.id, user.id.toString(), user.name, user.email)
      if (result.success) {
        setSnackbar({ open: true, message: 'Successfully registered for the event!', severity: 'success' })
      } else {
        setSnackbar({ open: true, message: result.error || 'Registration failed', severity: 'error' })
      }
    } finally {
      setRegistering(false)
    }
  }

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: event.title,
          text: event.description,
          url: window.location.href
        })
      } catch (err) {
        // User cancelled or error
      }
    } else {
      // Fallback - copy to clipboard
      await navigator.clipboard.writeText(window.location.href)
      setSnackbar({ open: true, message: 'Event link copied to clipboard!', severity: 'success' })
    }
    setShowShare(false
    )
  }

  return (
    <Container maxWidth="lg" sx={{ py: 3 }}>
      {/* Back Button */}
      <Button
        variant="text"
        startIcon={<ArrowBack />}
        onClick={() => navigate(-1)}
        sx={{ mb: 2, color: 'text.secondary', '&:hover': { color: 'text.primary' } }}
      >
        Back to Events
      </Button>

      <Grid container spacing={4}>
        {/* Main Content */}
        <Grid item xs={12} lg={8}>
          {/* Event Image */}
          <Box sx={{ borderRadius: 3, overflow: 'hidden', mb: 3, position: 'relative' }}>
            <CardMedia
              component="img"
              image={event.image}
              alt={event.title}
              sx={{ height: 400, objectFit: 'cover', width: '100%' }}
            />
            {/* Badge overlay */}
            <Box sx={{ position: 'absolute', top: 16, right: 16, display: 'flex', gap: 1, flexWrap: 'wrap' }}>
              <Chip
                label={event.category}
                icon={<Icon fontSize="small" />}
                size="small"
                color={color}
                variant="filled"
                sx={{ fontWeight: 500 }}
              />
              {event.isFeatured && (
                <Chip label="Featured" icon={<Star fontSize="small" />} size="small" color="warning" variant="filled" sx={{ fontWeight: 500 }} />
              )}
              {isFull && (
                <Chip label="Full" size="small" color="error" variant="filled" sx={{ fontWeight: 500 }} />
              )}
            </Box>
          </Box>

          {/* Event Title & Meta */}
          <Box sx={{ mb: 3 }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 2, mb: 2 }}>
              <Box>
                <Typography variant="h3" fontWeight={700} gutterBottom component="h1">
                  {event.title}
                </Typography>
                <Typography variant="h6" color="text.secondary" fontWeight={400}>
                  Organized by {event.organizer}
                </Typography>
              </Box>
              <Box sx={{ display: 'flex', gap: 1 }}>
                <IconButton onClick={() => setShowShare(true)} aria-label="Share event">
                  <Share />
                </IconButton>
                {isAuthenticated && isStudent && (
                  <IconButton
                    onClick={handleRegister}
                    disabled={isFull || registered || registering}
                    aria-label={registered ? 'Registered' : isFull ? 'Event full' : 'Register'}
                    color={registered ? 'success' : 'primary'}
                  >
                    {registered ? <Favorite /> : <FavoriteBorder />}
                  </IconButton>
                )}
              </Box>
            </Box>

            {/* Event Details Grid */}
            <Paper elevation={0} sx={{ p: 3, border: '1px solid #e2e8f0', borderRadius: 2, background: '#fafafa' }}>
              <Grid container spacing={3}>
                <Grid item xs={12} sm={6}>
                  <ListItem disablePadding sx={{ display: 'flex', alignItems: 'flex-start', gap: 1.5 }}>
                    <ListItemIcon sx={{ color: 'primary.main', mt: 0.5, flexShrink: 0 }}>
                      <CalendarMonth />
                    </ListItemIcon>
                    <ListItemText
                      primary="Date"
                      secondary={
                        <Typography variant="body1" fontWeight={500}>
                          {formatDate(event.date)}
                        </Typography>
                      }
                    />
                  </ListItem>
                </Grid>
                <Grid item xs={12} sm={6}>
                  <ListItem disablePadding sx={{ display: 'flex', alignItems: 'flex-start', gap: 1.5 }}>
                    <ListItemIcon sx={{ color: 'primary.main', mt: 0.5, flexShrink: 0 }}>
                      <AccessTime />
                    </ListItemIcon>
                    <ListItemText
                      primary="Time"
                      secondary={
                        <Typography variant="body1" fontWeight={500}>
                          {formatTime(event.time)} - {formatTime(event.endTime)}
                        </Typography>
                      }
                    />
                  </ListItem>
                </Grid>
                <Grid item xs={12} sm={6}>
                  <ListItem disablePadding sx={{ display: 'flex', alignItems: 'flex-start', gap: 1.5 }}>
                    <ListItemIcon sx={{ color: 'primary.main', mt: 0.5, flexShrink: 0 }}>
                      <LocationOn />
                    </ListItemIcon>
                    <ListItemText
                      primary="Location"
                      secondary={
                        <Typography variant="body1" fontWeight={500}>
                          {event.location}
                        </Typography>
                      }
                    />
                  </ListItem>
                </Grid>
                <Grid item xs={12} sm={6}>
                  <ListItem disablePadding sx={{ display: 'flex', alignItems: 'flex-start', gap: 1.5 }}>
                    <ListItemIcon sx={{ color: 'primary.main', mt: 0.5, flexShrink: 0 }}>
                      <People />
                    </ListItemIcon>
                    <ListItemText
                      primary="Capacity"
                      secondary={
                        <Typography variant="body1" fontWeight={500}>
                          {event.registeredCount} / {event.capacity} registered
                        </Typography>
                      }
                    />
                  </ListItem>
                </Grid>
              </Grid>
            </Paper>
          </Box>

          {/* Description */}
          <Paper elevation={0} sx={{ p: 3, border: '1px solid #e2e8f0', borderRadius: 2, mb: 3 }}>
            <Typography variant="h6" fontWeight={700} gutterBottom>
              About this Event
            </Typography>
            <Typography variant="body1" color="text.primary" paragraph sx={{ lineHeight: 1.8, whiteSpace: 'pre-line' }}>
              {event.description}
            </Typography>
          </Paper>

          {/* Tags */}
          {event.tags && event.tags.length > 0 && (
            <Paper elevation={0} sx={{ p: 3, border: '1px solid #e2e8f0', borderRadius: 2, mb: 3 }}>
              <Typography variant="h6" fontWeight={700} gutterBottom>
                Tags
              </Typography>
              <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                {event.tags.map((tag) => (
                  <Chip key={tag} label={tag} size="small" variant="outlined" color="primary" />
                ))}
              </Box>
            </Paper>
          )}

          {/* Capacity Progress */}
          <Paper elevation={0} sx={{ p: 3, border: '1px solid #e2e8f0', borderRadius: 2 }}>
            <Typography variant="h6" fontWeight={700} gutterBottom>
              Registration Status
            </Typography>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
              <Typography variant="body1">
                {event.registeredCount} of {event.capacity} spots filled
              </Typography>
              <Typography variant="body1" fontWeight={600} color={isFull ? 'error.main' : 'success.main'}>
                {Math.round((event.registeredCount / event.capacity) * 100)}%
              </Typography>
            </Box>
            <Box
              sx={{
                height: 12,
                borderRadius: 6,
                backgroundColor: '#e2e8f0',
                overflow: 'hidden'
              }}
            >
              <Box
                sx={{
                  height: '100%',
                  width: `${Math.min((event.registeredCount / event.capacity) * 100, 100)}%`,
                  borderRadius: 6,
                  background: isFull
                    ? 'linear-gradient(90deg, #ef4444, #f87171)'
                    : 'linear-gradient(90deg, #2563eb, #3b82f6)',
                  transition: 'width 0.5s ease'
                }}
              />
            </Box>
          </Paper>
        </Grid>

        {/* Sidebar - Registration Card */}
        <Grid item xs={12} lg={4}>
          <Paper elevation={3} sx={{ p: 3, borderRadius: 3, position: 'sticky', top: 100, height: 'fit-content' }}>
            <Typography variant="h6" fontWeight={700} gutterBottom>
              Register for Event
            </Typography>

            {isAuthenticated ? (
              <>
                {registered ? (
                  <Box sx={{ textAlign: 'center', py: 2 }}>
                    <Box sx={{ color: 'success.main', mb: 2, display: 'inline-flex', p: 2, borderRadius: '50%', bgcolor: 'success.light' }}>
                      <Favorite fontSize="large" />
                    </Box>
                    <Typography variant="h6" fontWeight={600} color="success.main" gutterBottom>
                      You're Registered!
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      We'll send you a reminder before the event.
                    </Typography>
                    <Button
                      fullWidth
                      variant="outlined"
                      color="error"
                      onClick={() => { /* cancel registration */ }}
                      sx={{ mt: 2 }}
                      startIcon={<CancelIcon />}
                    >
                      Cancel Registration
                    </Button>
                  </Box>
                ) : isFull ? (
                  <Box sx={{ textAlign: 'center', py: 2 }}>
                    <Box sx={{ color: 'error.main', mb: 2, display: 'inline-flex', p: 2, borderRadius: '50%', bgcolor: 'error.light' }}>
                      <EventBusyIcon fontSize="large" />
                    </Box>
                    <Typography variant="h6" fontWeight={600} color="error.main" gutterBottom>
                      Event is Full
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      All spots have been taken. Check back for cancellations.
                    </Typography>
                  </Box>
                ) : (
                  <>
                    <Typography variant="body2" color="text.secondary" gutterBottom>
                      Secure your spot now. Registration is free and instant.
                    </Typography>
                    <Button
                      fullWidth
                      variant="contained"
                      size="large"
                      onClick={handleRegister}
                      disabled={registering}
                      startIcon={registering ? <CircularProgress size={20} color="inherit" /> : <EventIcon />}
                      sx={{ py: 1.5, mb: 2 }}
                    >
                      {registering ? 'Registering...' : 'Register Now'}
                    </Button>
                    <Typography variant="caption" color="text.secondary" textAlign="center" display="block">
                      You'll receive a confirmation email with event details.
                    </Typography>
                  </>
                )}
            ) : (
              <>
                <Typography variant="body2" color="text.secondary" gutterBottom>
                  Create a free account or log in to register for this event.
                </Typography>
                <Button
                  fullWidth
                  variant="contained"
                  size="large"
                  component={Link}
                  to="/register"
                  startIcon={<PersonAddIcon />}
                  sx={{ py: 1.5, mb: 1 }}
                >
                  Create Account
                </Button>
                <Button
                  fullWidth
                  variant="outlined"
                  size="large"
                  component={Link}
                  to="/login"
                  sx={{ py: 1.5 }}
                >
                  Log In
                </Button>
              </>
            )}

            {/* Quick Info */}
            <Divider sx={{ my: 3 }} />
            <Typography variant="subtitle2" fontWeight={600} gutterBottom color="text.secondary">
              Quick Info
            </Typography>
            <List dense>
              <ListItem disablePadding>
                <ListItemIcon sx={{ minWidth: 36, color: 'text.secondary' }}>
                  <CalendarMonth fontSize="small" />
                </ListItemIcon>
                <ListItemText
                  primary="Date"
                  secondary={formatDate(event.date)}
                />
              </ListItem>
              <ListItem disablePadding>
                <ListItemIcon sx={{ minWidth: 36, color: 'text.secondary' }}>
                  <AccessTime fontSize="small" />
                </ListItemIcon>
                <ListItemText
                  primary="Time"
                  secondary={`${formatTime(event.time)} - ${formatTime(event.endTime)}`}
                />
              </ListItem>
              <ListItem disablePadding>
                <ListItemIcon sx={{ minWidth: 36, color: 'text.secondary' }}>
                  <LocationOn fontSize="small" />
                </ListItemIcon>
                <ListItemText
                  primary="Location"
                  secondary={event.location}
                />
              </ListItem>
            </List>
          </Paper>
        </Grid>
      </Grid>

      {/* Share Dialog */}
      <ShareDialog open={showShare} onClose={() => setShowShare(false)} onShare={handleShare} event={event} />

      {/* Snackbar */}
      <Snackbar
        open={snackbar.open}
        autoHideDuration={4000}
        onClose={() => setSnackbar({ ...snackbar, open: false })}
      >
        <Alert onClose={() => setSnackbar({ ...snackbar, open: false })} severity={snackbar.severity} sx={{ width: '100%' }}>
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Container>
  )
}

function ShareDialog({ open, onClose, onShare, event }) {
  return (
    <Box
      sx={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        zIndex: 1300,
        display: open ? 'flex' : 'none',
        alignItems: 'center',
        justifyContent: 'center',
        bgcolor: 'rgba(0,0,0,0.5)',
        backdropFilter: 'blur(4px)'
      }}
      onClick={onClose}
    >
      <Paper sx={{ p: 3, borderRadius: 3, maxWidth: 400, width: '90%', mx: 2 }} onClick={(e) => e.stopPropagation()}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
          <Typography variant="h6" fontWeight={600}>Share Event</Typography>
          <IconButton onClick={onClose} size="small"><CloseIcon /></IconButton>
        </Box>
        <Typography variant="body2" color="text.secondary" gutterBottom>
          Share "{event.title}" with friends
        </Typography>
        <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center', mb: 3 }}>
          <IconButton
            size="large"
            variant="outlined"
            onClick={onShare}
            aria-label="Copy link"
            sx={{ color: 'primary.main', borderColor: 'primary.main' }}
          >
            <ContentCopy />
          </IconButton>
          <IconButton
            size="large"
            variant="outlined"
            aria-label="Share via native"
            sx={{ color: 'secondary.main', borderColor: 'secondary.main' }}
          >
            <Share />
          </IconButton>
        </Box>
        <Divider />
        <Typography variant="caption" color="text.secondary" textAlign="center">
          Link: {window.location.href}
        </Typography>
      </Paper>
    </Box>
  )
}

// Need imports
import { Event as EventIcon, Close as CloseIcon, Cancel as CancelIcon, EventBusy as EventBusyIcon, PersonAdd as PersonAddIcon } from '@mui/icons-material'

function formatDate(dateString) {
  const date = new Date(dateString)
  return date.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })
}

function formatTime(timeString) {
  if (!timeString) return ''
  const [hours, minutes] = timeString.split(':')
  const hour = parseInt(hours)
  const ampm = hour >= 12 ? 'PM' : 'AM'
  const displayHour = hour % 12 || 12
  return `${displayHour}:${minutes} ${ampm}`
}

export default EventDetails