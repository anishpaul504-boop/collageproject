import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  Box, Grid, Card, CardContent, Typography, Button, Chip,
  Paper, List, ListItem, ListItemIcon, ListItemText,
  Divider, Tabs, Tab
} from '@mui/material'
import {
  Event as EventIcon, CalendarMonth, LocationOn, AccessTime,
  People, Dashboard, EventNote,
  Person, Settings, Add, FilterList, History, Visibility, Feedback
} from '@mui/icons-material'
import { useAuth } from '../context/AuthContext'
import { useEvents } from '../context/EventContext'

function StudentDashboard() {
  const { user } = useAuth()
  const { getUserRegistrations, upcomingEvents } = useEvents()
  const navigate = useNavigate()
  const [tab, setTab] = useState(0)

  // Defensive check: if no user, redirect or return null
  if (!user) {
    return <Box sx={{ p: 3 }}><Typography>Please log in to view the dashboard.</Typography></Box>
  }

  const registrations = getUserRegistrations(user.id?.toString() || '1')

  // Defensive check: ensure upcomingEvents exists
  const safeUpcomingEvents = upcomingEvents || []

  const upcomingRegistrations = registrations.filter(reg => {
    const event = safeUpcomingEvents.find(e => e.id === reg.eventId)
    return event && new Date(event.date) >= new Date()
  })

  const pastRegistrations = registrations.filter(reg => {
    const event = safeUpcomingEvents.find(e => e.id === reg.eventId)
    return !event || new Date(event.date) < new Date()
  })

  const stats = [
    { label: 'Total Registrations', value: registrations.length, icon: <EventNote color="primary" />, color: 'primary' },
    { label: 'Upcoming Events', value: upcomingRegistrations.length, icon: <CalendarMonth color="success" />, color: 'success' },
    { label: 'Events Attended', value: pastRegistrations.length, icon: <EventIcon color="info" />, color: 'info' }
  ]

  return (
    <Box>
      {/* Welcome Header */}
      <Paper elevation={0} sx={{ p: { xs: 3, md: 4 }, mb: 4, border: '1px solid #e2e8f0', borderRadius: 3, background: 'linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%)' }}>
        <Box sx={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 2 }}>
          <Box>
            <Typography variant="h4" fontWeight={700} gutterBottom>
              Welcome back, {user.name?.split(' ')[0] || 'Student'}! 👋
            </Typography>
            <Typography variant="body1" color="text.secondary">
              Here's what's happening with your events
            </Typography>
          </Box>
          <Box sx={{ display: 'flex', gap: 2 }}>
            <Button component={Link} to="/events" variant="outlined" startIcon={<EventIcon />}>
              Browse Events
            </Button>
          </Box>
        </Box>
      </Paper>

      {/* Stats Cards */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        {stats.map((stat, index) => (
          <Grid item xs={6} sm={4} key={index}>
            <Card sx={{ height: '100%', borderRadius: 2, border: '1px solid #e2e8f0' }}>
              <CardContent>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <Box>
                    <Typography variant="caption" color="text.secondary" gutterBottom>
                      {stat.label}
                    </Typography>
                    <Typography variant="h4" fontWeight={700} color={stat.color + '.main'}>
                      {stat.value}
                    </Typography>
                  </Box>
                  <Box sx={{ p: 1, borderRadius: 2, bgcolor: stat.color + '.light', color: stat.color + '.main' }}>
                    {stat.icon}
                  </Box>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* Tabs */}
      <Paper elevation={0} sx={{ border: '1px solid #e2e8f0', borderRadius: 2, overflow: 'hidden' }}>
        <Tabs
          value={tab}
          onChange={(_, value) => setTab(value)}
          variant="fullWidth"
          sx={{ borderBottom: 1, borderColor: 'divider', minHeight: 48 }}
        >
          <Tab label="Upcoming" sx={{ textTransform: 'none', fontWeight: 500 }} />
          <Tab label="Past Events" sx={{ textTransform: 'none', fontWeight: 500 }} />
        </Tabs>

        <Box sx={{ p: 3 }}>
          {tab === 0 && (
            <RegistrationsList
              registrations={upcomingRegistrations}
              title="Upcoming Events"
              emptyMessage="You haven't registered for any upcoming events yet."
            />
          )}
          {tab === 1 && (
            <RegistrationsList
              registrations={pastRegistrations}
              title="Past Events"
              emptyMessage="No past events yet."
            />
          )}
        </Box>
      </Paper>
    </Box>
  )
}

function RegistrationsList({ registrations, title, emptyMessage }) {
  const { getEventById } = useEvents()

  if (registrations.length === 0) {
    return (
      <Box sx={{ textAlign: 'center', py: 6 }}>
        <Typography variant="body1" color="text.secondary">
          {emptyMessage}
        </Typography>
      </Box>
    )
  }

  return (
    <List dense>
      {registrations.map((reg) => {
        const event = getEventById(reg.eventId)
        if (!event) return null
        return (
          <ListItem key={reg.id} divider>
            <ListItemText
              primary={<Typography fontWeight={600}>{event.title}</Typography>}
              secondary={`${formatDate(event.date)} at ${formatTime(event.time)} | ${event.location}`}
            />
          </ListItem>
        )
      })}
    </List>
  )
}

function formatDate(dateString) {
  const date = new Date(dateString)
  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })
}

function formatTime(timeString) {
  if (!timeString) return ''
  return timeString
}

export default StudentDashboard