import React, { useState, useEffect } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import {
  Box, Container, Grid, Card, CardMedia, CardContent, Typography, Button,
  Chip, TextField, FormControl, InputLabel, Select, MenuItem,
  Paper, Divider, Alert, CircularProgress, Stepper, Step,
  StepLabel, StepConnector, Avatar, IconButton, Backdrop,
  Snackbar, Checkbox, FormControlLabel, InputAdornment
} from '@mui/material'
import {
  CalendarMonth, LocationOn, AccessTime, Person, Email,
  ArrowBack, Check, Close, Event as EventIcon,
  VerifiedUser, Shield, Description,
  Login as LoginIcon, PersonAdd as PersonAddIcon,
  Visibility as VisibilityIcon, EventBusy as EventBusyIcon,
  Star as StarIcon, Info as InfoIcon, CheckCircle as CheckCircleIcon,
  PhotoCamera as PhotoCameraIcon, Tag as TagIcon,
  Delete as DeleteIcon, Delete as DeleteAltIcon
} from '@mui/icons-material'
import { useAuth } from '../context/AuthContext'
import { useEvents } from '../context/EventContext'

function StudentRegistration() {
  const { eventId } = useParams()
  const navigate = useNavigate()
  const { user, isAuthenticated } = useAuth()
  const { getEventById, registerForEvent, isUserRegistered } = useEvents()
  const [activeStep, setActiveStep] = useState(0)
  const [registering, setRegistering] = useState(false)
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    dietaryRequirements: '',
    accessibilityNeeds: '',
    emergencyContact: '',
    emergencyPhone: '',
    agreeToTerms: false
  })
  const [errors, setErrors] = useState({})
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' })
  const [registered, setRegistered] = useState(false)

  const event = getEventById(eventId)
  const isFull = event && event.registeredCount >= event.capacity
  const alreadyRegistered = isAuthenticated && isUserRegistered(eventId, user?.id?.toString() || '1')

  useEffect(() => {
    if (user) {
      setFormData(prev => ({
        ...prev,
        fullName: user.name || '',
        email: user.email || ''
      }))
    }
  }, [user])

  if (!event) {
    return (
      <Container maxWidth="md" sx={{ py: 6, textAlign: 'center' }}>
        <Alert severity="warning" sx={{ mb: 3 }}>
          Event not found. It may have been removed or the link is invalid.
        </Alert>
        <Button component={Link} to="/events" variant="contained" startIcon={<ArrowBack />}>
          Browse Events
        </Button>
      </Container>
    )
  }

  if (alreadyRegistered) {
    return (
      <Container maxWidth="md" sx={{ py: 6, textAlign: 'center' }}>
        <Box sx={{ color: 'success.main', mb: 3, display: 'inline-flex', p: 3, borderRadius: '50%', bgcolor: 'success.light' }}>
          <VerifiedUser fontSize={64} />
        </Box>
        <Typography variant="h4" fontWeight={700} gutterBottom>
          Already Registered!
        </Typography>
        <Typography variant="body1" color="text.secondary" sx={{ mb: 4, maxWidth: 400, mx: 'auto' }}>
          You're already registered for "{event.title}". Check your email for confirmation details.
        </Typography>
        <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center' }}>
          <Button component={Link} to={`/events/${eventId}`} variant="outlined" startIcon={<VisibilityIcon />}>
            View Event
          </Button>
          <Button component={Link} to="/my-registrations" variant="contained" startIcon={<EventIcon />}>
            My Registrations
          </Button>
        </Box>
      </Container>
    )
  }

  if (!isAuthenticated) {
    return (
      <Container maxWidth="md" sx={{ py: 6, textAlign: 'center' }}>
        <Box sx={{ color: 'primary.main', mb: 3, display: 'inline-flex', p: 3, borderRadius: '50%', bgcolor: 'primary.light' }}>
          <Person fontSize={64} />
        </Box>
        <Typography variant="h4" fontWeight={700} gutterBottom>
          Login Required
        </Typography>
        <Typography variant="body1" color="text.secondary" sx={{ mb: 4, maxWidth: 400, mx: 'auto' }}>
          Please log in or create an account to register for "{event.title}".
        </Typography>
        <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center' }}>
          <Button component={Link} to="/login" variant="outlined" startIcon={<LoginIcon />}>
            Log In
          </Button>
          <Button component={Link} to="/register" variant="contained" startIcon={<PersonAddIcon />}>
            Create Account
          </Button>
        </Box>
      </Container>
    )
  }

  if (isFull) {
    return (
      <Container maxWidth="md" sx={{ py: 6, textAlign: 'center' }}>
        <Box sx={{ color: 'error.main', mb: 3, display: 'inline-flex', p: 3, borderRadius: '50%', bgcolor: 'error.light' }}>
          <EventBusyIcon fontSize={64} />
        </Box>
        <Typography variant="h4" fontWeight={700} gutterBottom>
          Event is Full
        </Typography>
        <Typography variant="body1" color="text.secondary" sx={{ mb: 4, maxWidth: 400, mx: 'auto' }}>
          Sorry, "{event.title}" has reached its maximum capacity of {event.capacity} attendees.
        </Typography>
        <Button component={Link} to="/events" variant="contained" startIcon={<EventIcon />}>
          Browse Other Events
        </Button>
      </Container>
    )
  }

  const steps = [
    { label: 'Event Info', icon: <EventIcon /> },
    { label: 'Your Details', icon: <Person /> },
    { label: 'Additional Info', icon: <Description /> },
    { label: 'Confirm', icon: <Check /> }
  ]

  const handleNext = () => {
    if (validateStep(activeStep)) {
      setActiveStep(prev => Math.min(prev + 1, steps.length - 1))
    }
  }

  const handleBack = () => {
    setActiveStep(prev => Math.max(prev - 1, 0))
  }

  const validateStep = (step) => {
    const newErrors = {}
    if (step === 1) {
      if (!formData.fullName.trim()) newErrors.fullName = 'Full name is required'
      if (!formData.email.trim()) newErrors.email = 'Email is required'
      else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) newErrors.email = 'Invalid email format'
    }
    if (step === 3) {
      if (!formData.agreeToTerms) newErrors.agreeToTerms = 'You must agree to the terms'
    }
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }))
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }))
    }
  }

  const handleSubmit = async () => {
    if (!validateStep(activeStep)) return
    setRegistering(true)
    try {
      const result = registerForEvent(event.id, user.id.toString(), formData.fullName, formData.email)
      if (result.success) {
        setRegistered(true)
        setSnackbar({ open: true, message: 'Successfully registered for the event!', severity: 'success' })
      } else {
        setSnackbar({ open: true, message: result.error || 'Registration failed', severity: 'error' })
      }
    } catch (error) {
      setSnackbar({ open: true, message: 'Registration failed', severity: 'error' })
    } finally {
      setRegistering(false)
    }
  }

  return (
    <Container maxWidth="lg" sx={{ py: 3 }}>
      <Button variant="text" startIcon={<ArrowBack />} onClick={() => navigate(-1)} sx={{ mb: 2 }}>
        Back to Event
      </Button>

      <Paper elevation={0} sx={{ p: 3, mb: 3, border: '1px solid #e2e8f0', borderRadius: 2 }}>
        <Stepper activeStep={activeStep} alternativeLabel connector={<StepConnector />} sx={{ '& .MuiStepConnector-line': { borderColor: 'primary.main' } }}>
          {steps.map((step, index) => (
            <Step key={step.label} completed={index < activeStep}>
              <StepLabel
                StepIconComponent={({ completed, active }) => (
                  <Box
                    sx={{
                      width: 36, height: 36, borderRadius: '50%',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      bgcolor: completed || active ? 'primary.main' : 'grey.300',
                      color: completed || active ? 'white' : 'grey.600',
                      fontWeight: 600, fontSize: 14,
                      border: completed || active ? 'none' : '2px solid',
                      borderColor: 'grey.300'
                    }}
                  >
                    {completed ? <CheckCircleIcon fontSize="small" /> : step.icon}
                  </Box>
                )}
              >
                {step.label}
              </StepLabel>
            </Step>
          ))}
        </Stepper>
      </Paper>

      <Grid container spacing={4}>
        <Grid item xs={12} lg={5}>
          <Card sx={{ height: '100%', position: 'sticky', top: 100 }}>
            <CardMedia
              component="img"
              image={event.image}
              alt={event.title}
              sx={{ height: 200, objectFit: 'cover' }}
            />
            <CardContent>
              <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap', mb: 2 }}>
                <Chip label={event.category} size="small" variant="outlined" color="primary" />
                {event.isFeatured && <Chip label="Featured" icon={<StarIcon />} size="small" color="warning" variant="filled" />}
              </Box>
              <Typography variant="h6" fontWeight={700} gutterBottom>
                {event.title}
              </Typography>
              <Typography variant="body2" color="text.secondary" gutterBottom>
                {event.organizer}
              </Typography>
              <Divider sx={{ my: 2 }} />
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <Box sx={{ p: 1, borderRadius: 1, bgcolor: 'primary.light', color: 'primary.main' }}>
                    <CalendarMonth fontSize="small" />
                  </Box>
                  <Box>
                    <Typography variant="caption" color="text.secondary">Date</Typography>
                    <Typography variant="body2" fontWeight={500}>{formatDate(event.date)}</Typography>
                  </Box>
                </Box>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <Box sx={{ p: 1, borderRadius: 1, bgcolor: 'primary.light', color: 'primary.main' }}>
                    <AccessTime fontSize="small" />
                  </Box>
                  <Box>
                    <Typography variant="caption" color="text.secondary">Time</Typography>
                    <Typography variant="body2" fontWeight={500}>{formatTime(event.time)} - {formatTime(event.endTime)}</Typography>
                  </Box>
                </Box>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <Box sx={{ p: 1, borderRadius: 1, bgcolor: 'primary.light', color: 'primary.main' }}>
                    <LocationOn fontSize="small" />
                  </Box>
                  <Box>
                    <Typography variant="caption" color="text.secondary">Location</Typography>
                    <Typography variant="body2" fontWeight={500}>{event.location}</Typography>
                  </Box>
                </Box>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <Box sx={{ p: 1, borderRadius: 1, bgcolor: 'primary.light', color: 'primary.main' }}>
                    <People fontSize="small" />
                  </Box>
                  <Box>
                    <Typography variant="caption" color="text.secondary">Spots Remaining</Typography>
                    <Typography variant="body2" fontWeight={500} color={event.registeredCount >= event.capacity ? 'error.main' : 'success.main'}>
                      {event.capacity - event.registeredCount} of {event.capacity}
                    </Typography>
                  </Box>
                </Box>
              </Box>
              <Divider sx={{ my: 2 }} />
              <Typography variant="body2" color="text.secondary" paragraph>
                {event.description}
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} lg={7}>
          <Paper elevation={0} sx={{ p: 3, border: '1px solid #e2e8f0', borderRadius: 2, minHeight: 500 }}>
            {activeStep === 0 && <Step1EventInfo event={event} />}
            {activeStep === 1 && <Step2PersonalDetails formData={formData} errors={errors} onChange={handleInputChange} />}
            {activeStep === 2 && <Step3AdditionalInfo formData={formData} onChange={handleInputChange} />}
            {activeStep === 3 && <Step4Confirmation event={event} formData={formData} user={user} onSubmit={handleSubmit} registering={registering} registered={registered} />}
          </Paper>
        </Grid>
      </Grid>

      <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 3, position: 'sticky', bottom: 0, left: 0, right: 0, maxWidth: 1200, mx: 'auto', px: 3, pb: 3, background: 'linear-gradient(to top, white, transparent)' }}>
        <Button variant="outlined" onClick={handleBack} disabled={activeStep === 0} startIcon={<ArrowBack />}>
          Back
        </Button>
        <Box sx={{ display: 'flex', gap: 2 }}>
          {activeStep < steps.length - 1 && !registered && (
            <Button variant="contained" onClick={handleNext} endIcon={<ArrowForward />} disabled={registering}>
              {registering ? 'Processing...' : 'Continue'}
            </Button>
          )}
          {activeStep === steps.length - 1 && !registered && (
            <Button variant="contained" onClick={handleSubmit} disabled={registering || !formData.agreeToTerms} startIcon={registering ? <CircularProgress size={18} color="inherit" /> : <Shield />}>
              {registering ? 'Registering...' : 'Confirm Registration'}
            </Button>
          )}
          {registered && (
            <Button variant="contained" component={Link} to="/my-registrations" startIcon={<EventIcon />}>
              View My Registrations
            </Button>
          )}
        </Box>
      </Box>

      {registered && (
        <Backdrop open={registered} sx={{ zIndex: 1300 }}>
          <Paper sx={{ p: 4, maxWidth: 400, mx: 'auto', textAlign: 'center', borderRadius: 3 }}>
            <Box sx={{ color: 'success.main', mb: 2, display: 'inline-flex', p: 2, borderRadius: '50%', bgcolor: 'success.light' }}>
              <CheckCircleIcon fontSize={48} />
            </Box>
            <Typography variant="h5" fontWeight={700} gutterBottom>
              Registration Confirmed!
            </Typography>
            <Typography variant="body1" color="text.secondary" gutterBottom>
              You're now registered for <strong>{event.title}</strong>.
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
              A confirmation email has been sent to {formData.email}.
            </Typography>
            <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center' }}>
              <Button component={Link} to="/my-registrations" variant="contained" startIcon={<EventIcon />}>
                My Registrations
              </Button>
              <Button component={Link} to="/events" variant="outlined" startIcon={<EventIcon />}>
                Browse More Events
              </Button>
            </Box>
          </Paper>
        </Backdrop>
      )}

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

function Step1EventInfo({ event }) {
  return (
    <Box>
      <Typography variant="h6" fontWeight={700} gutterBottom>
        Event Information
      </Typography>
      <Typography variant="body1" color="text.secondary" gutterBottom>
        Please review the event details before proceeding with registration.
      </Typography>
      <Paper elevation={0} sx={{ p: 2, border: '1px solid #e2e8f0', borderRadius: 2, background: '#fafafa' }}>
        <Box sx={{ display: 'flex', gap: 1.5, mb: 2 }}>
          <Avatar sx={{ width: 60, height: 60, bgcolor: 'primary.main' }}>
            <EventIcon color="white" fontSize="large" />
          </Avatar>
          <Box sx={{ flex: 1 }}>
            <Typography variant="h6" fontWeight={700}>{event.title}</Typography>
            <Typography variant="body2" color="text.secondary">{event.organizer}</Typography>
          </Box>
        </Box>
        <Divider sx={{ mb: 2 }} />
        <Grid container spacing={2}>
          <Grid item xs={6}>
            <Typography variant="caption" color="text.secondary">Date</Typography>
            <Typography variant="body2" fontWeight={500}>{formatDate(event.date)}</Typography>
          </Grid>
          <Grid item xs={6}>
            <Typography variant="caption" color="text.secondary">Time</Typography>
            <Typography variant="body2" fontWeight={500}>{formatTime(event.time)} - {formatTime(event.endTime)}</Typography>
          </Grid>
          <Grid item xs={6}>
            <Typography variant="caption" color="text.secondary">Location</Typography>
            <Typography variant="body2" fontWeight={500}>{event.location}</Typography>
          </Grid>
          <Grid item xs={6}>
            <Typography variant="caption" color="text.secondary">Category</Typography>
            <Typography variant="body2" fontWeight={500}>{event.category}</Typography>
          </Grid>
        </Grid>
      </Paper>
      <Alert severity="info" sx={{ mt: 3 }} icon={<InfoIcon />}>
        By continuing, you agree to receive event communications and confirm your attendance.
      </Alert>
    </Box>
  )
}

function Step2PersonalDetails({ formData, errors, onChange }) {
  return (
    <Box>
      <Typography variant="h6" fontWeight={700} gutterBottom>
        Personal Details
      </Typography>
      <Typography variant="body1" color="text.secondary" gutterBottom>
        Please confirm or update your information.
      </Typography>
      <Grid container spacing={3} sx={{ mt: 2 }}>
        <Grid item xs={12} sm={6}>
          <TextField
            fullWidth
            label="Full Name *"
            value={formData.fullName}
            onChange={(e) => onChange('fullName', e.target.value)}
            error={!!errors.fullName}
            helperText={errors.fullName}
            required
            InputProps={{ startAdornment: <InputAdornment position="start"><Person /></InputAdornment> }}
          />
        </Grid>
        <Grid item xs={12} sm={6}>
          <TextField
            fullWidth
            label="Email Address *"
            type="email"
            value={formData.email}
            onChange={(e) => onChange('email', e.target.value)}
            error={!!errors.email}
            helperText={errors.email}
            required
            InputProps={{ startAdornment: <InputAdornment position="start"><Email /></InputAdornment> }}
          />
        </Grid>
        <Grid item xs={12} sm={6}>
          <TextField
            fullWidth
            label="Phone Number"
            type="tel"
            value={formData.phone}
            onChange={(e) => onChange('phone', e.target.value)}
            InputProps={{ startAdornment: <InputAdornment position="start"><PhoneIcon /></InputAdornment> }}
          />
        </Grid>
        <Grid item xs={12} sm={6}>
          <TextField
            fullWidth
            label="Emergency Contact Name"
            value={formData.emergencyContact}
            onChange={(e) => onChange('emergencyContact', e.target.value)}
            InputProps={{ startAdornment: <InputAdornment position="start"><PersonIcon /></InputAdornment> }}
          />
        </Grid>
        <Grid item xs={12}>
          <TextField
            fullWidth
            label="Emergency Contact Phone"
            type="tel"
            value={formData.emergencyPhone}
            onChange={(e) => onChange('emergencyPhone', e.target.value)}
            InputProps={{ startAdornment: <InputAdornment position="start"><PhoneIcon /></InputAdornment> }}
          />
        </Grid>
      </Grid>
    </Box>
  )
}

function Step3AdditionalInfo({ formData, onChange }) {
  return (
    <Box>
      <Typography variant="h6" fontWeight={700} gutterBottom>
        Additional Information
      </Typography>
      <Typography variant="body1" color="text.secondary" gutterBottom>
        Help us make your experience better (optional).
      </Typography>
      <Grid container spacing={3} sx={{ mt: 2 }}>
        <Grid item xs={12}>
          <TextField
            fullWidth
            label="Dietary Requirements"
            multiline
            rows={3}
            value={formData.dietaryRequirements}
            onChange={(e) => onChange('dietaryRequirements', e.target.value)}
            placeholder="Any allergies, dietary restrictions, or food preferences?"
            InputProps={{ startAdornment: <InputAdornment position="start"><TagIcon /></InputAdornment> }}
          />
        </Grid>
        <Grid item xs={12}>
          <TextField
            fullWidth
            label="Accessibility Needs"
            multiline
            rows={3}
            value={formData.accessibilityNeeds}
            onChange={(e) => onChange('accessibilityNeeds', e.target.value)}
            placeholder="Any accommodations you may need?"
            InputProps={{ startAdornment: <InputAdornment position="start"><PhotoCameraIcon /></InputAdornment> }}
          />
        </Grid>
      </Grid>
    </Box>
  )
}

function Step4Confirmation({ event, formData, user, onSubmit, registering, registered }) {
  return (
    <Box>
      <Typography variant="h6" fontWeight={700} gutterBottom>
        Confirm Registration
      </Typography>
      <Typography variant="body1" color="text.secondary" gutterBottom>
        Please review your information and confirm your registration.
      </Typography>

      <Paper elevation={0} sx={{ p: 2, border: '1px solid #e2e8f0', borderRadius: 2, mb: 3, background: '#fafafa' }}>
        <Typography variant="subtitle1" fontWeight={600} gutterBottom>Event</Typography>
        <Typography variant="body1" fontWeight={500}>{event.title}</Typography>
        <Typography variant="body2" color="text.secondary">{formatDate(event.date)} at {formatTime(event.time)}</Typography>
        <Typography variant="body2" color="text.secondary">{event.location}</Typography>
      </Paper>

      <Paper elevation={0} sx={{ p: 2, border: '1px solid #e2e8f0', borderRadius: 2, mb: 3, background: '#fafafa' }}>
        <Typography variant="subtitle1" fontWeight={600} gutterBottom>Your Details</Typography>
        <Grid container spacing={1}>
          <Grid item xs={6}><Typography variant="body2" color="text.secondary">Name</Typography></Grid>
          <Grid item xs={6}><Typography variant="body2" fontWeight={500}>{formData.fullName}</Typography></Grid>
          <Grid item xs={6}><Typography variant="body2" color="text.secondary">Email</Typography></Grid>
          <Grid item xs={6}><Typography variant="body2" fontWeight={500}>{formData.email}</Typography></Grid>
          {formData.phone && (
            <>
              <Grid item xs={6}><Typography variant="body2" color="text.secondary">Phone</Typography></Grid>
              <Grid item xs={6}><Typography variant="body2" fontWeight={500}>{formData.phone}</Typography></Grid>
            </>
          )}
        </Grid>
      </Paper>

      <FormControlLabel
        control={
          <Checkbox checked={formData.agreeToTerms} onChange={(e) => onChange('agreeToTerms', e.target.checked)} color="primary" required />
        }
        label={
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.5 }}>
            <Typography variant="body1">
              I agree to the <Link to="/terms" variant="body1">Terms & Conditions</Link> and <Link to="/privacy" variant="body1">Privacy Policy</Link>
            </Typography>
            <Typography variant="caption" color="text.secondary">
              I understand my information will be used for event management and communications.
            </Typography>
          </Box>
        }
      />

      {registered && (
        <Alert severity="success" sx={{ mt: 3 }} icon={<CheckCircleIcon />}>
          Registration confirmed! Redirecting...
        </Alert>
      )}
    </Box>
  )
}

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

export default StudentRegistration