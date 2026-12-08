import React from 'react'
import { Link } from 'react-router-dom'
import {
  Box, Grid, Card, CardMedia, CardContent, Typography, Button,
  Chip, Container, Paper, Divider, Accordion, AccordionSummary,
  AccordionDetails, List, ListItem, ListItemIcon, ListItemText
} from '@mui/material'
import {
  Event as EventIcon, CalendarMonth, LocationOn, People, Star,
  ArrowForward, ExpandMore, School, Business, Favorite,
  Code, MusicNote, Public, VolunteerActivism
} from '@mui/icons-material'
import { useEvents } from '../context/EventContext'
import { useAuth } from '../context/AuthContext'
import LoadingSpinner from '../components/LoadingSpinner'

const categoryIcons = {
  Social: <People color="primary" />,
  Career: <Business color="secondary" />,
  Wellness: <Favorite color="error" />,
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

function Home() {
  const { featuredEvents, upcomingEvents, loading, categories } = useEvents()
  const { isAuthenticated, isStudent, isAdmin } = useAuth()

  if (loading) {
    return <LoadingSpinner fullScreen message="Loading events..." />
  }

  const stats = [
    { label: 'Upcoming Events', value: upcomingEvents.length, icon: <EventIcon color="primary" /> },
    { label: 'Categories', value: categories.length - 1, icon: <CategoryIcon /> },
    { label: 'Students Registered', value: '1,200+', icon: <People color="secondary" /> },
    { label: 'Campus Locations', value: '15+', icon: <LocationOn color="success" /> }
  ]

  return (
    <Box>
      {/* Hero Section */}
      <Box
        sx={{
          position: 'relative',
          borderRadius: 3,
          overflow: 'hidden',
          mb: 5,
          background: 'linear-gradient(135deg, #2563eb 0%, #7c3aed 100%)',
          color: 'white',
          minHeight: { xs: 400, md: 500 },
          display: 'flex',
          alignItems: 'center'
        }}
      >
        {/* Background decoration */}
        <Box
          sx={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundImage: 'url("data:image/svg+xml,%3Csvg width=\'60\' height=\'60\' viewBox=\'0 0 60 60\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'none\' fill-rule=\'evenodd\'%3E%3Cg fill=\'%23ffffff\' fill-opacity=\'0.03\'%3E%3Cpath d=\'M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z\'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")',
            opacity: 0.5
          }}
        />
        <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 1, py: { xs: 6, md: 8 } }}>
          <Grid container spacing={3} alignItems="center">
            <Grid item xs={12} md={7}>
              <Box sx={{ animate: true }}>
                <Chip
                  label="New Semester, New Opportunities"
                  icon={<Star />}
                  variant="outlined"
                  sx={{
                    borderColor: 'rgba(255,255,255,0.5)',
                    color: 'white',
                    mb: 3,
                    fontWeight: 500
                  }}
                />
                <Typography
                  variant="h2"
                  component="h1"
                  gutterBottom
                  sx={{
                    fontWeight: 800,
                    lineHeight: 1.1,
                    mb: 3,
                    textShadow: '0 2px 4px rgba(0,0,0,0.1)'
                  }}
                >
                  Discover & Join Campus Events
                </Typography>
                <Typography
                  variant="h6"
                  sx={{
                    opacity: 0.9,
                    mb: 4,
                    fontWeight: 400,
                    maxWidth: '600px'
                  }}
                >
                  From career fairs to cultural festivals, hackathons to wellness workshops.
                  Find events that match your interests and connect with your campus community.
                </Typography>
                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2 }}>
                  <Button
                    component={Link}
                    to="/events"
                    variant="contained"
                    size="large"
                    startIcon={<EventIcon />}
                    sx={{
                      bgcolor: 'white',
                      color: '#2563eb',
                      fontWeight: 600,
                      px: 4,
                      '&:hover': { bgcolor: '#f8fafc' }
                    }}
                  >
                    Browse All Events
                  </Button>
                  {isAuthenticated ? (
                    <Button
                      component={Link}
                      to={isAdmin ? '/admin/events/new' : '/dashboard'}
                      variant="outlined"
                      size="large"
                      startIcon={isAdmin ? <AdminPanelSettingsIcon /> : <DashboardIcon />}
                      sx={{
                        borderColor: 'white',
                        color: 'white',
                        fontWeight: 600,
                        px: 4,
                        '&:hover': { borderColor: 'white', bgcolor: 'rgba(255,255,255,0.1)' }
                      }}
                    >
                      {isAdmin ? 'Manage Events' : 'My Dashboard'}
                    </Button>
                  ) : (
                    <Button
                      component={Link}
                      to="/register"
                      variant="outlined"
                      size="large"
                      startIcon={<PersonAddIcon />}
                      sx={{
                        borderColor: 'white',
                        color: 'white',
                        fontWeight: 600,
                        px: 4,
                        '&:hover': { borderColor: 'white', bgcolor: 'rgba(255,255,255,0.1)' }
                      }}
                    >
                      Get Started Free
                    </Button>
                  )}
                </Box>
              </Box>
            </Grid>
            <Grid item xs={12} md={5}>
              <Paper
                elevation={8}
                sx={{
                  p: 3,
                  borderRadius: 3,
                  background: 'rgba(255,255,255,0.95)',
                  backdropFilter: 'blur(10px)',
                  color: 'text.primary'
                }}
              >
                <Typography variant="h6" fontWeight={700} gutterBottom textAlign="center">
                  Quick Stats
                </Typography>
                <Divider sx={{ mb: 2 }} />
                <Grid container spacing={2}>
                  {stats.map((stat, index) => (
                    <Grid item xs={6} key={index}>
                      <Box sx={{ textAlign: 'center', p: 1 }}>
                        <Box sx={{ color: 'primary.main', mb: 1, display: 'flex', justifyContent: 'center' }}>
                          {stat.icon}
                        </Box>
                        <Typography variant="h4" fontWeight={700} color="primary.main">
                          {stat.value}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          {stat.label}
                        </Typography>
                      </Box>
                    </Grid>
                  ))}
                </Grid>
              </Paper>
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* Featured Events */}
      {featuredEvents.length > 0 && (
        <Box sx={{ mb: 5 }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3, flexWrap: 'wrap', gap: 2 }}>
            <Box>
              <Typography variant="h4" fontWeight={700} gutterBottom>
                Featured Events
              </Typography>
              <Typography variant="body1" color="text.secondary">
                Hand-picked events you won't want to miss
              </Typography>
            </Box>
            <Button
              component={Link}
              to="/events"
              variant="outlined"
              startIcon={<EventIcon />}
              endIcon={<ArrowForward />}
            >
              View All
            </Button>
          </Box>
          <Grid container spacing={3}>
            {featuredEvents.map((event, index) => (
              <Grid item xs={12} sm={6} lg={3} key={event.id}>
                <EventCard event={event} featured={true} />
              </Grid>
            ))}
          </Grid>
        </Box>
      )}

      {/* Upcoming Events */}
      <Box sx={{ mb: 5 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3, flexWrap: 'wrap', gap: 2 }}>
          <Box>
            <Typography variant="h4" fontWeight={700} gutterBottom>
              Upcoming This Month
            </Typography>
            <Typography variant="body1" color="text.secondary">
              {upcomingEvents.length} events scheduled
            </Typography>
          </Box>
          <Button
            component={Link}
            to="/events"
            variant="outlined"
            startIcon={<CalendarMonth />}
            endIcon={<ArrowForward />}
          >
            View Calendar
          </Button>
        </Box>
        <Grid container spacing={3}>
          {upcomingEvents.slice(0, 6).map((event) => (
            <Grid item xs={12} sm={6} lg={4} key={event.id}>
              <EventCard event={event} />
            </Grid>
          ))}
        </Grid>
      </Box>

      {/* Categories */}
      <Box sx={{ mb: 5 }}>
        <Typography variant="h4" fontWeight={700} gutterBottom textAlign="center">
          Browse by Category
        </Typography>
        <Typography variant="body1" color="text.secondary" textAlign="center" sx={{ mb: 4, maxWidth: 600, mx: 'auto' }}>
          Explore events tailored to your interests and academic goals
        </Typography>
        <Grid container spacing={2} justifyContent="center">
          {categories.filter(c => c !== 'all').map((category) => (
            <Grid item xs={6} sm={4} md={3} lg={2} key={category}>
              <CategoryCard category={category} />
            </Grid>
          ))}
        </Grid>
      </Box>

      {/* Features */}
      <Box sx={{ mb: 5, background: 'linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%)', borderRadius: 3, p: { xs: 3, md: 5 } }}>
        <Typography variant="h4" fontWeight={700} textAlign="center" gutterBottom>
          Why Choose CampusEvents?
        </Typography>
        <Typography variant="body1" color="text.secondary" textAlign="center" sx={{ mb: 5, maxWidth: 600, mx: 'auto' }}>
          Built by students, for students. Our platform makes event discovery simple and registration seamless.
        </Typography>
        <Grid container spacing={3}>
          {features.map((feature, index) => (
            <Grid item xs={12} sm={6} lg={3} key={index}>
              <FeatureCard feature={feature} />
            </Grid>
          ))}
        </Grid>
      </Box>

      {/* CTA Section */}
      <Box
        sx={{
          textAlign: 'center',
          py: { xs: 5, md: 8 },
          background: 'linear-gradient(135deg, #1e293b 0%, #0f172a 100%)',
          borderRadius: 3,
          color: 'white'
        }}
      >
        <Typography variant="h3" fontWeight={700} gutterBottom sx={{ maxWidth: 700, mx: 'auto' }}>
          Ready to Get Involved?
        </Typography>
        <Typography variant="h6" sx={{ opacity: 0.8, mb: 4, maxWidth: 600, mx: 'auto', fontWeight: 400 }}>
          Join thousands of students discovering amazing campus experiences. Create your free account today.
        </Typography>
        <Box sx={{ display: 'flex', justifyContent: 'center', gap: 2, flexWrap: 'wrap' }}>
          <Button
            component={Link}
            to="/register"
            variant="contained"
            size="large"
            startIcon={<PersonAddIcon />}
            sx={{ px: 5, bgcolor: '#2563eb', '&:hover': { bgcolor: '#1d4ed8' } }}
          >
            Create Free Account
          </Button>
          <Button
            component={Link}
            to="/events"
            variant="outlined"
            size="large"
            sx={{ px: 5, borderColor: 'white', color: 'white', '&:hover': { borderColor: 'white', bgcolor: 'rgba(255,255,255,0.1)' } }}
          >
            Explore Events First
          </Button>
        </Box>
      </Box>
    </Box>
  )
}

// Helper components
function EventCard({ event, featured = false }) {
  const Icon = categoryIcons[event.category] ? categoryIcons[event.category].type : EventIcon
  const color = categoryColors[event.category] || 'primary'
  const isFull = event.registeredCount >= event.capacity
  const fillPercent = (event.registeredCount / event.capacity) * 100

  return (
    <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column', transition: 'all 0.3s', '&:hover': { transform: 'translateY(-4px)', boxShadow: 8 } }}>
      <CardMedia
        component="img"
        image={event.image}
        alt={event.title}
        sx={{ height: featured ? 220 : 180, objectFit: 'cover' }}
        title={event.title}
      />
      <CardContent sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column', p: 2 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 1 }}>
          <Chip
            label={event.category}
            icon={<Icon fontSize="small" />}
            size="small"
            color={color}
            variant="outlined"
            sx={{ fontWeight: 500 }}
          />
          {event.isFeatured && (
            <Chip label="Featured" icon={<Star fontSize="small" />} size="small" color="warning" variant="filled" sx={{ fontWeight: 500 }} />
          )}
        </Box>
        <Typography variant="h6" fontWeight={700} gutterBottom sx={{ lineHeight: 1.3, display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
          {event.title}
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 1.5, display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical', overflow: 'hidden', flexGrow: 1 }}>
          {event.description}
        </Typography>
        <Divider sx={{ mb: 1.5 }} />
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <CalendarMonth sx={{ fontSize: 16, color: 'text.secondary' }} />
            <Typography variant="body2" color="text.secondary">
              {formatDate(event.date)} at {formatTime(event.time)}
            </Typography>
          </Box>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <LocationOn sx={{ fontSize: 16, color: 'text.secondary' }} />
            <Typography variant="body2" color="text.secondary">
              {event.location}
            </Typography>
          </Box>
        </Box>
        <Box sx={{ mt: 1.5, pt: 1.5, borderTop: 1, borderColor: 'divider' }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 0.5 }}>
            <Typography variant="caption" color="text.secondary">
              {event.registeredCount} / {event.capacity} registered
            </Typography>
            <Typography variant="caption" color={isFull ? 'error.main' : 'success.main'} fontWeight={600}>
              {isFull ? 'Full' : `${Math.round(fillPercent)}%`}
            </Typography>
          </Box>
          <Box
            sx={{
              height: 6,
              borderRadius: 3,
              backgroundColor: '#e2e8f0',
              overflow: 'hidden'
            }}
          >
            <Box
              sx={{
                height: '100%',
                width: `${Math.min(fillPercent, 100)}%`,
                borderRadius: 3,
                background: isFull
                  ? 'linear-gradient(90deg, #ef4444, #f87171)'
                  : 'linear-gradient(90deg, #2563eb, #3b82f6)',
                transition: 'width 0.3s ease'
              }}
            />
          </Box>
        </Box>
      </CardContent>
    </Card>
  )
}

function CategoryCard({ category }) {
  const Icon = categoryIcons[category] ? categoryIcons[category].type : EventIcon
  const color = categoryColors[category] || 'primary'

  return (
    <Button
      component={Link}
      to={`/events?category=${category}`}
      variant="outlined"
      sx={{
        height: 120,
        textTransform: 'none',
        flexDirection: 'column',
        gap: 1,
        p: 2,
        borderWidth: 2,
        borderRadius: 2,
        '&:hover': {
          borderColor: `${color}.main`,
          bgcolor: `${color}.light`,
          transform: 'translateY(-2px)',
          boxShadow: 3
        }
      }}
    >
      <Box sx={{ color: `${color}.main`, p: 1, borderRadius: 2, bgcolor: `${color}.light` }}>
        <Icon fontSize="large" />
      </Box>
      <Typography variant="subtitle1" fontWeight={600} color="text.primary">
        {category}
      </Typography>
    </Button>
  )
}

function FeatureCard({ feature }) {
  return (
    <Paper sx={{ p: 3, textAlign: 'center', height: '100%', borderRadius: 2, border: '1px solid #e2e8f0', transition: 'all 0.3s', '&:hover': { transform: 'translateY(-2px)', boxShadow: 3 } }}>
      <Box sx={{ color: 'primary.main', mb: 2, display: 'inline-flex', p: 1.5, borderRadius: 2, bgcolor: 'primary.light' }}>
        {feature.icon}
      </Box>
      <Typography variant="h6" fontWeight={700} gutterBottom>
        {feature.title}
      </Typography>
      <Typography variant="body2" color="text.secondary">
        {feature.description}
      </Typography>
    </Paper>
  )
}

const features = [
  {
    title: 'Easy Discovery',
    description: 'Search and filter events by category, date, tags, and keywords. Find exactly what you\'re looking for in seconds.',
    icon: <SearchIcon fontSize="large" />
  },
  {
    title: 'One-Click Registration',
    description: 'Register for events instantly with your student account. Get automatic confirmations and calendar reminders.',
    icon: <EventIcon fontSize="large" />
  },
  {
    title: 'Personal Dashboard',
    description: 'Track all your registrations, view upcoming events, and manage your schedule from one central place.',
    icon: <DashboardIcon fontSize="large" />
  },
  {
    title: 'Mobile Friendly',
    description: 'Access CampusEvents anywhere, anytime. Our responsive design works perfectly on phones, tablets, and desktops.',
    icon: <PhoneIcon fontSize="large" />
  }
]

// Icons needed
import { Search as SearchIcon, Dashboard as DashboardIcon, Phone as PhoneIcon, PersonAdd as PersonAddIcon, AdminPanelSettings as AdminPanelSettingsIcon } from '@mui/icons-material'

function formatDate(dateString) {
  const date = new Date(dateString)
  return date.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })
}

function formatTime(timeString) {
  if (!timeString) return ''
  const [hours, minutes] = timeString.split(':')
  const hour = parseInt(hours)
  const ampm = hour >= 12 ? 'PM' : 'AM'
  const displayHour = hour % 12 || 12
  return `${displayHour}:${minutes} ${ampm}`
}

// Category icon component
function CategoryIcon() {
  return <EventIcon color="info" />
}

export default Home