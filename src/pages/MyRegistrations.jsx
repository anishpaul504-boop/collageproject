import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Box, Grid, Card, CardMedia, CardContent, Typography, Button,
  Chip, Paper, List, ListItem, ListItemIcon, ListItemText,
  Divider, IconButton, Tabs, Tab, Alert, Dialog, DialogTitle,
  DialogContent, DialogActions, CircularProgress, Snackbar
} from '@mui/material'
import {
  Event as EventIcon, CalendarMonth, LocationOn, AccessTime,
  People, ChevronRight, Delete as DeleteIcon, Star as StarIcon,
  ExpandMore, ExpandLess, Feedback as FeedbackIcon,
  CheckCircle as CheckCircleIcon, History as HistoryIcon,
  Visibility as VisibilityIcon, StarBorder
} from '@mui/icons-material'
import { useAuth } from '../context/AuthContext'
import { useEvents } from '../context/EventContext'

function MyRegistrations() {
  const { user } = useAuth()
  const { getUserRegistrations, getEventById, cancelRegistration } = useEvents()
  const [tab, setTab] = useState(0)
  const [cancelDialog, setCancelDialog] = useState({ open: false, registration: null })
  const [cancelling, setCancelling] = useState(false)
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' })

  const registrations = getUserRegistrations(user?.id?.toString() || '1')

  // Separate upcoming and past
  const now = new Date()
  const upcomingRegs = registrations.filter(reg => {
    const event = getEventById(reg.eventId)
    return event && new Date(event.date) >= now
  }).sort((a, b) => {
    const ea = getEventById(a.eventId)
    const eb = getEventById(b.eventId)
    return new Date(ea?.date) - new Date(eb?.date)
  })

  const pastRegs = registrations.filter(reg => {
    const event = getEventById(reg.eventId)
    return event && new Date(event.date) < now
  }).sort((a, b) => {
    const ea = getEventById(a.eventId)
    const eb = getEventById(b.eventId)
    return new Date(eb?.date) - new Date(ea?.date)
  })

  const handleCancel = (registration) => {
    setCancelDialog({ open: true, registration })
  }

  const confirmCancel = async () => {
    if (!cancelDialog.registration) return
    setCancelling(true)
    try {
      const result = cancelRegistration(cancelDialog.registration.id)
      if (result.success) {
        setSnackbar({ open: true, message: 'Registration cancelled successfully', severity: 'success' })
      } else {
        setSnackbar({ open: true, message: result.error || 'Failed to cancel', severity: 'error' })
      }
    } finally {
      setCancelling(false)
      setCancelDialog({ open: false, registration: null })
    }
  }

  return (
    <Box>
      {/* Header */}
      <Box sx={{ mb: 4 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 2, mb: 2 }}>
          <Box>
            <Typography variant="h3" fontWeight={700} gutterBottom>
              My Registrations
            </Typography>
            <Typography variant="body1" color="text.secondary">
              Manage your event registrations and track upcoming events
            </Typography>
          </Box>
          <Button component={Link} to="/events" variant="contained" startIcon={<EventIcon />}>
            Browse More Events
          </Button>
        </Box>

        {/* Stats */}
        <Grid container spacing={2}>
          <Grid item xs={6} sm={3}>
            <StatCard label="Total" value={registrations.length} icon={<EventIcon />} color="primary" />
          </Grid>
          <Grid item xs={6} sm={3}>
            <StatCard label="Upcoming" value={upcomingRegs.length} icon={<CalendarMonth />} color="success" />
          </Grid>
          <Grid item xs={6} sm={3}>
            <StatCard label="Past" value={pastRegs.length} icon={<HistoryIcon />} color="info" />
          </Grid>
          <Grid item xs={6} sm={3}>
            <StatCard label="Attended" value={pastRegs.length} icon={<CheckCircleIcon />} color="warning" />
          </Grid>
        </Grid>
      </Box>

      {/* Tabs */}
      <Paper elevation={0} sx={{ border: '1px solid #e2e8f0', borderRadius: 2, overflow: 'hidden' }}>
        <Tabs
          value={tab}
          onChange={(_, value) => setTab(value)}
          variant="fullWidth"
          sx={{ borderBottom: 1, borderColor: 'divider' }}
        >
          <Tab
            label={`Upcoming (${upcomingRegs.length})`}
            icon={<EventIcon />}
            sx={{ textTransform: 'none', fontWeight: 500, minHeight: 48 }}
          />
          <Tab
            label={`Past Events (${pastRegs.length})`}
            icon={<HistoryIcon />}
            sx={{ textTransform: 'none', fontWeight: 500, minHeight: 48 }}
          />
        </Tabs>

        <Box sx={{ p: 3 }}>
          {tab === 0 ? (
            <RegistrationsList
              registrations={upcomingRegs}
              emptyMessage="You haven't registered for any upcoming events yet."
              emptyAction={{ label: 'Browse Events', href: '/events' }}
              showCancel={true}
              onCancel={handleCancel}
            />
          ) : (
            <RegistrationsList
              registrations={pastRegs}
              emptyMessage="No past events yet. Your attended events will appear here."
              showFeedback={true}
            />
          )}
        </Box>
      </Paper>

      {/* Cancel Confirmation Dialog */}
      <Dialog open={cancelDialog.open} onClose={() => setCancelDialog({ open: false, registration: null })}>
        <DialogTitle>Cancel Registration</DialogTitle>
        <DialogContent>
          <Typography>
            Are you sure you want to cancel your registration for this event?
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setCancelDialog({ open: false, registration: null })}>No, Keep it</Button>
          <Button onClick={confirmCancel} color="error" disabled={cancelling}>
            {cancelling ? 'Cancelling...' : 'Yes, Cancel'}
          </Button>
        </DialogActions>
      </Dialog>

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
    </Box>
  )
}

function StatCard({ label, value, icon, color }) {
  return (
    <Card sx={{ height: '100%', borderRadius: 2, border: '1px solid #e2e8f0', textAlign: 'center' }}>
      <CardContent sx={{ py: 2 }}>
        <Box sx={{ color: `${color}.main`, mb: 1, display: 'inline-flex', p: 1, borderRadius: 2, bgcolor: `${color}.light` }}>
          {icon}
        </Box>
        <Typography variant="h4" fontWeight={700} color={`${color}.main`} gutterBottom>
          {value}
        </Typography>
        <Typography variant="caption" color="text.secondary">
          {label}
        </Typography>
      </CardContent>
    </Card>
  )
}

function RegistrationsList({ registrations, emptyMessage, emptyAction, showCancel, onCancel, showFeedback }) {
  const { getEventById } = useEvents()

  if (registrations.length === 0) {
    return (
      <Box sx={{ textAlign: 'center', py: 6 }}>
        <EventIcon sx={{ fontSize: 64, color: 'text.disabled', mb: 2 }} />
        <Typography variant="h6" fontWeight={600} color="text.secondary" gutterBottom>
          No Registrations
        </Typography>
        <Typography variant="body1" color="text.secondary" sx={{ maxWidth: 400, mx: 'auto', mb: 3 }}>
          {emptyMessage}
        </Typography>
        {emptyAction && (
          <Button component={Link} to={emptyAction.href} variant="contained" startIcon={<EventIcon />}>
            {emptyAction.label}
          </Button>
        )}
      </Box>
    )
  }

  return (
    <List dense>
      {registrations.map((reg) => {
        const event = getEventById(reg.eventId)
        if (!event) return null

        const isUpcoming = new Date(event.date) >= new Date()
        const fillPercent = (event.registeredCount / event.capacity) * 100

        return (
          <Box key={reg.id} sx={{ borderBottom: 1, borderColor: 'divider' }}>
            <ListItem
              disablePadding
              sx={{ py: 2 }}
              secondaryAction={
                <Box sx={{ display: 'flex', alignItems: 'center', px: 2, gap: 1 }}>
                  <Button
                    size="small"
                    component={Link}
                    to={`/events/${event.id}`}
                    startIcon={<VisibilityIcon />}
                  >
                    View
                  </Button>
                </Box>
              }
            >
              <Box sx={{ position: 'relative', width: 100, height: 100, borderRadius: 2, overflow: 'hidden', flexShrink: 0, mr: 2 }}>
                <img
                  src={event.image}
                  alt={event.title}
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
              </Box>
              <ListItemText
                primary={
                  <Box sx={{ display: 'flex', alignItems: 'flex-start', gap: 1, flexWrap: 'wrap' }}>
                    <Typography variant="subtitle1" fontWeight={600} sx={{ flex: 1 }}>
                      {event.title}
                    </Typography>
                    <Chip
                      label={event.category}
                      size="small"
                      variant="outlined"
                      color="primary"
                      sx={{ mt: 0.5 }}
                    />
                  </Box>
                }
                secondary={
                  <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2, mt: 1 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                      <CalendarMonth fontSize="small" color="action" />
                      <Typography variant="body2" color="text.secondary">
                        {formatDate(event.date)}
                      </Typography>
                    </Box>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                      <LocationOn fontSize="small" color="action" />
                      <Typography variant="body2" color="text.secondary">
                        {event.location}
                      </Typography>
                    </Box>
                  </Box>
                }
              />
            </ListItem>

            {/* Actions */}
            <Box sx={{ px: 3, pb: 2, display: 'flex', justifyContent: 'flex-end', gap: 1 }}>
              {showCancel && isUpcoming && (
                <Button
                  size="small"
                  variant="outlined"
                  color="error"
                  startIcon={<DeleteIcon />}
                  onClick={() => onCancel(reg)}
                >
                  Cancel
                </Button>
              )}
              {showFeedback && (
                <Button
                  size="small"
                  variant="outlined"
                  startIcon={<FeedbackIcon />}
                >
                  Leave Feedback
                </Button>
              )}
            </Box>
          </Box>
        )
      })}
    </List>
  )
}

function formatDate(dateString) {
  const date = new Date(dateString)
  return date.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })
}

function formatTime(timeString) {
  if (!timeString) return ''
  return timeString
}

export default MyRegistrations