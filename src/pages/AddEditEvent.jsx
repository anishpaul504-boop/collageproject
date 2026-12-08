import React, { useState, useEffect } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import {
  Box, Container, Grid, Card, CardContent, Typography, Button,
  TextField, FormControl, InputLabel, Select, MenuItem,
  Paper, Divider, Alert, CircularProgress, Stepper, Step,
  StepLabel, StepConnector, Avatar, IconButton, Backdrop,
  Snackbar, Chip, FormControlLabel, Checkbox, Switch
} from '@mui/material'
import {
  ArrowBack, Save, Delete, Image, PhotoCamera,
  Event as EventIcon, CalendarMonth, AccessTime,
  LocationOn, People, Category, Tag, Star,
  CheckCircle, Error, DragIndicator
} from '@mui/icons-material'
import { useEvents } from '../context/EventContext'
import { useAuth } from '../context/AuthContext'

const CATEGORIES = ['Social', 'Career', 'Wellness', 'Technology', 'Cultural', 'Academic', 'Entertainment']
const ALL_TAGS = ['Free Food', 'Live Music', 'Clubs', 'Freshmen', 'Internships', 'Jobs', 'Networking', 'Tech', 'Mental Health', 'Workshop', 'Free', 'Certification', 'Coding', 'Prizes', 'Team', 'Innovation', 'Food', 'Performance', 'Culture', 'International', 'Graduate School', 'Research', 'Funding', 'Applications', 'Sustainability', 'Green', 'Funding', 'Music', 'Concert', 'Outdoor', 'Food Trucks']

function AddEditEvent() {
  const { id } = useParams()
  const navigate = useNavigate()
  const isEditing = Boolean(id)
  const { user } = useAuth()
  const { createEvent, updateEvent, getEventById } = useEvents()
  const [activeStep, setActiveStep] = useState(0)
  const [saving, setSaving] = useState(false)
  const [imagePreview, setImagePreview] = useState('')
  const [imageFile, setImageFile] = useState(null)
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' })
  const [errors, setErrors] = useState({})

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    category: 'Social',
    date: '',
    time: '10:00',
    endTime: '12:00',
    location: '',
    capacity: 100,
    organizer: user?.name || 'Campus Events Team',
    tags: [],
    isFeatured: false,
    image: ''
  })

  // Load event data if editing
  useEffect(() => {
    if (isEditing && id) {
      const event = getEventById(id)
      if (event) {
        setFormData({
          title: event.title,
          description: event.description,
          category: event.category,
          date: event.date,
          time: event.time,
          endTime: event.endTime || '',
          location: event.location,
          capacity: event.capacity,
          organizer: event.organizer,
          tags: event.tags || [],
          isFeatured: event.isFeatured,
          image: event.image
        })
        setImagePreview(event.image)
      }
    }
  }, [id, isEditing, getEventById])

  const steps = [
    { label: 'Basic Info', icon: <EventIcon /> },
    { label: 'Date & Location', icon: <CalendarMonth /> },
    { label: 'Details & Tags', icon: <Tag /> },
    { label: 'Image & Settings', icon: <Image /> }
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
    if (step === 0) {
      if (!formData.title.trim()) newErrors.title = 'Event title is required'
      if (formData.title.length < 5) newErrors.title = 'Title must be at least 5 characters'
      if (!formData.description.trim()) newErrors.description = 'Description is required'
      if (formData.description.length < 20) newErrors.description = 'Description must be at least 20 characters'
    }
    if (step === 1) {
      if (!formData.date) newErrors.date = 'Event date is required'
      else if (new Date(formData.date) < new Date().setHours(0,0,0,0)) newErrors.date = 'Event date cannot be in the past'
      if (!formData.time) newErrors.time = 'Start time is required'
      if (!formData.location.trim()) newErrors.location = 'Location is required'
      if (!formData.capacity || formData.capacity < 1) newErrors.capacity = 'Capacity must be at least 1'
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

  const handleTagChange = (tag) => {
    setFormData(prev => ({
      ...prev,
      tags: prev.tags.includes(tag)
        ? prev.tags.filter(t => t !== tag)
        : [...prev.tags, tag]
    }))
  }

  const handleImageChange = (event) => {
    const file = event.target.files[0]
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        setSnackbar({ open: true, message: 'Image must be less than 5MB', severity: 'error' })
        return
      }
      if (!file.type.startsWith('image/')) {
        setSnackbar({ open: true, message: 'File must be an image', severity: 'error' })
        return
      }
      setImageFile(file)
      const reader = new FileReader()
      reader.onload = (e) => setImagePreview(e.target.result)
      reader.readAsDataURL(file)
    }
  }

  const handleSubmit = async () => {
    if (!validateStep(activeStep)) return
    if (!validateStep(1)) return

    setSaving(true)
    try {
      const eventData = {
        ...formData,
        capacity: parseInt(formData.capacity),
        date: formData.date,
        image: imagePreview || 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&q=80'
      }

      if (isEditing) {
        updateEvent(id, eventData)
        setSnackbar({ open: true, message: 'Event updated successfully!', severity: 'success' })
      } else {
        createEvent(eventData)
        setSnackbar({ open: true, message: 'Event created successfully!', severity: 'success' })
      }
      setTimeout(() => navigate('/admin'), 1500)
    } catch (error) {
      setSnackbar({ open: true, message: isEditing ? 'Failed to update event' : 'Failed to create event', severity: 'error' })
    } finally {
      setSaving(false)
    }
  }

  const handleDelete = () => {
    if (window.confirm('Are you sure you want to delete this event? This cannot be undone.')) {
      // Would call deleteEvent here
      navigate('/admin')
    }
  }

  return (
    <Container maxWidth="xl" sx={{ py: 3 }}>
      {/* Header */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 2, mb: 4 }}>
        <Box>
          <Button variant="text" startIcon={<ArrowBack />} onClick={() => navigate(-1)} sx={{ mb: 1 }}>
            Back to Admin
          </Button>
          <Typography variant="h3" fontWeight={700} gutterBottom>
            {isEditing ? 'Edit Event' : 'Create New Event'}
          </Typography>
          <Typography variant="body1" color="text.secondary">
            {isEditing ? 'Update event details and settings' : 'Fill in the details to create a new campus event'}
          </Typography>
        </Box>
        {isEditing && (
          <Button variant="outlined" color="error" startIcon={<DeleteIcon />} onClick={handleDelete}>
            Delete Event
          </Button>
        )}
      </Box>

      {/* Stepper */}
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
                    {completed ? <CheckCircle fontSize="small" /> : step.icon}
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
        {/* Main Form */}
        <Grid item xs={12} lg={8}>
          <Paper elevation={0} sx={{ p: 3, border: '1px solid #e2e8f0', borderRadius: 2, minHeight: 500 }}>
            {activeStep === 0 && <Step1BasicInfo formData={formData} errors={errors} onChange={handleInputChange} />}
            {activeStep === 1 && <Step2DateLocation formData={formData} errors={errors} onChange={handleInputChange} />}
            {activeStep === 2 && <Step3DetailsTags formData={formData} onChange={handleInputChange} handleTagChange={handleTagChange} />}
            {activeStep === 3 && <Step4ImageSettings formData={formData} imagePreview={imagePreview} imageFile={imageFile} onImageChange={handleImageChange} onChange={handleInputChange} />}
          </Paper>
        </Grid>

        {/* Preview Sidebar */}
        <Grid item xs={12} lg={4}>
          <EventPreview
            formData={formData}
            imagePreview={imagePreview}
            isEditing={isEditing}
          />
        </Grid>
      </Grid>

      {/* Navigation */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 3, position: 'sticky', bottom: 0, background: 'white', py: 2, borderTop: 1, borderColor: 'divider' }}>
        <Button variant="outlined" onClick={handleBack} disabled={activeStep === 0} startIcon={<ArrowBack />}>
          Back
        </Button>
        <Box sx={{ display: 'flex', gap: 2 }}>
          {activeStep < steps.length - 1 && (
            <Button variant="contained" onClick={handleNext} endIcon={<ArrowForward />} disabled={saving}>
              {saving ? 'Saving...' : 'Continue'}
            </Button>
          )}
          {activeStep === steps.length - 1 && (
            <Button
              variant="contained"
              onClick={handleSubmit}
              disabled={saving}
              startIcon={saving ? <CircularProgress size={18} color="inherit" /> : <Save />}
              size="large"
            >
              {saving ? 'Saving...' : (isEditing ? 'Update Event' : 'Create Event')}
            </Button>
          )}
        </Box>
      </Box>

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

// Step 1: Basic Info
function Step1BasicInfo({ formData, errors, onChange }) {
  return (
    <Box>
      <Typography variant="h6" fontWeight={700} gutterBottom>
        Basic Information
      </Typography>
      <Typography variant="body1" color="text.secondary" gutterBottom>
        Start with the essential details about your event.
      </Typography>
      <Grid container spacing={3} sx={{ mt: 2 }}>
        <Grid item xs={12}>
          <TextField
            fullWidth
            label="Event Title *"
            value={formData.title}
            onChange={(e) => onChange('title', e.target.value)}
            error={!!errors.title}
            helperText={errors.title}
            required
            placeholder="e.g., Welcome Week Festival"
            InputProps={{
              startAdornment: <InputAdornment position="start"><EventIcon color="action" /></InputAdornment>
            }}
          />
        </Grid>
        <Grid item xs={12}>
          <TextField
            fullWidth
            label="Description *"
            multiline
            rows={6}
            value={formData.description}
            onChange={(e) => onChange('description', e.target.value)}
            error={!!errors.description}
            helperText={errors.description}
            required
            placeholder="Describe what attendees can expect, activities, speakers, etc."
            InputProps={{
              startAdornment: <InputAdornment position="start"><DescriptionIcon color="action" /></InputAdornment>
            }}
          />
        </Grid>
        <Grid item xs={12} sm={6}>
          <FormControl fullWidth variant="outlined" error={!!errors.category}>
            <InputLabel>Category *</InputLabel>
            <Select
              value={formData.category}
              label="Category"
              onChange={(e) => onChange('category', e.target.value)}
            >
              {CATEGORIES.map(cat => (
                <MenuItem key={cat} value={cat}>{cat}</MenuItem>
              ))}
            </Select>
          </FormControl>
        </Grid>
        <Grid item xs={12} sm={6}>
          <TextField
            fullWidth
            label="Organizer"
            value={formData.organizer}
            onChange={(e) => onChange('organizer', e.target.value)}
            placeholder="e.g., Student Life Office"
            InputProps={{
              startAdornment: <InputAdornment position="start"><PeopleIcon color="action" /></InputAdornment>
            }}
          />
        </Grid>
      </Grid>
    </Box>
  )
}

// Step 2: Date & Location
function Step2DateLocation({ formData, errors, onChange }) {
  const today = new Date().toISOString().split('T')[0]

  return (
    <Box>
      <Typography variant="h6" fontWeight={700} gutterBottom>
        Date, Time & Location
      </Typography>
      <Typography variant="body1" color="text.secondary" gutterBottom>
        When and where will your event take place?
      </Typography>
      <Grid container spacing={3} sx={{ mt: 2 }}>
        <Grid item xs={12} sm={6}>
          <TextField
            fullWidth
            label="Event Date *"
            type="date"
            value={formData.date}
            onChange={(e) => onChange('date', e.target.value)}
            error={!!errors.date}
            helperText={errors.date}
            required
            inputProps={{ min: today }}
            InputProps={{
              startAdornment: <InputAdornment position="start"><CalendarMonth color="action" /></InputAdornment>
            }}
          />
        </Grid>
        <Grid item xs={12} sm={6}>
          <TextField
            fullWidth
            label="Start Time *"
            type="time"
            value={formData.time}
            onChange={(e) => onChange('time', e.target.value)}
            error={!!errors.time}
            helperText={errors.time}
            required
            InputProps={{
              startAdornment: <InputAdornment position="start"><AccessTime color="action" /></InputAdornment>
            }}
          />
        </Grid>
        <Grid item xs={12} sm={6}>
          <TextField
            fullWidth
            label="End Time"
            type="time"
            value={formData.endTime}
            onChange={(e) => onChange('endTime', e.target.value)}
            InputProps={{
              startAdornment: <InputAdornment position="start"><AccessTime color="action" /></InputAdornment>
            }}
          />
        </Grid>
        <Grid item xs={12} sm={6}>
          <TextField
            fullWidth
            label="Capacity *"
            type="number"
            value={formData.capacity}
            onChange={(e) => onChange('capacity', e.target.value)}
            error={!!errors.capacity}
            helperText={errors.capacity}
            required
            min={1}
            max={10000}
            InputProps={{
              startAdornment: <InputAdornment position="start"><PeopleIcon color="action" /></InputAdornment>,
              endAdornment: <InputAdornment position="end">attendees</InputAdornment>
            }}
          />
        </Grid>
        <Grid item xs={12}>
          <TextField
            fullWidth
            label="Location *"
            value={formData.location}
            onChange={(e) => onChange('location', e.target.value)}
            error={!!errors.location}
            helperText={errors.location}
            required
            placeholder="e.g., Main Quad, Engineering Building Hall A"
            InputProps={{
              startAdornment: <InputAdornment position="start"><LocationOn color="action" /></InputAdornment>
            }}
          />
        </Grid>
      </Grid>
    </Box>
  )
}

// Step 3: Details & Tags
function Step3DetailsTags({ formData, onChange, handleTagChange }) {
  const suggestedTags = ALL_TAGS.filter(tag => !formData.tags.includes(tag)).slice(0, 12)

  return (
    <Box>
      <Typography variant="h6" fontWeight={700} gutterBottom>
        Tags & Additional Details
      </Typography>
      <Typography variant="body1" color="text.secondary" gutterBottom>
        Add tags to help students discover your event.
      </Typography>
      <Grid container spacing={3} sx={{ mt: 2 }}>
        <Grid item xs={12}>
          <Typography variant="subtitle1" fontWeight={600} gutterBottom>
            Selected Tags ({formData.tags.length})
          </Typography>
          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
            {formData.tags.length === 0 ? (
              <Typography variant="body2" color="text.secondary">No tags added yet</Typography>
            ) : (
              formData.tags.map(tag => (
                <Chip
                  key={tag}
                  label={tag}
                  onDelete={() => handleTagChange(tag)}
                  size="small"
                  variant="outlined"
                  color="primary"
                />
              ))
            )}
          </Box>
        </Grid>
        <Grid item xs={12}>
          <Divider sx={{ my: 2 }} />
        </Grid>
        <Grid item xs={12}>
          <Typography variant="subtitle1" fontWeight={600} gutterBottom>
            Suggested Tags
          </Typography>
          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
            {suggestedTags.map(tag => (
              <Chip
                key={tag}
                label={tag}
                onClick={() => handleTagChange(tag)}
                size="small"
                variant="outlined"
                color="default"
                sx={{ cursor: 'pointer', transition: 'all 0.2s', '&:hover': { borderColor: 'primary.main', bgcolor: 'primary.light' } }}
              />
            ))}
          </Box>
        </Grid>
        <Grid item xs={12}>
          <Divider sx={{ my: 2 }} />
        </Grid>
        <Grid item xs={12}>
          <TextField
            fullWidth
            label="Custom Tag"
            placeholder="Add a custom tag and press Enter"
            onKeyDown={(e) => {
              if (e.key === 'Enter' && e.target.value.trim()) {
                handleTagChange(e.target.value.trim())
                e.target.value = ''
              }
            }}
            InputProps={{
              startAdornment: <InputAdornment position="start"><TagIcon color="action" /></InputAdornment>
            }}
          />
        </Grid>
      </Grid>
    </Box>
  )
}

// Step 4: Image & Settings
function Step4ImageSettings({ formData, imagePreview, imageFile, onImageChange, onChange }) {
  return (
    <Box>
      <Typography variant="h6" fontWeight={700} gutterBottom>
        Event Image & Settings
      </Typography>
      <Typography variant="body1" color="text.secondary" gutterBottom>
        Upload a custom image or use the default. Configure additional settings.
      </Typography>
      <Grid container spacing={3} sx={{ mt: 2 }}>
        <Grid item xs={12}>
          <Box sx={{ textAlign: 'center', mb: 3 }}>
            <Box
              sx={{
                width: '100%',
                maxWidth: 400,
                height: 200,
                borderRadius: 2,
                overflow: 'hidden',
                border: '2px dashed',
                borderColor: imagePreview ? 'transparent' : 'primary.main',
                backgroundColor: '#fafafa',
                position: 'relative',
                cursor: 'pointer',
                transition: 'all 0.2s'
              }}
              onClick={() => document.getElementById('event-image-input')?.click()}
            >
              {imagePreview ? (
                <img src={imagePreview} alt="Event preview" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              ) : (
                <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', color: 'primary.main', p: 2 }}>
                  <PhotoCameraIcon sx={{ fontSize: 48, mb: 1 }} />
                  <Typography variant="h6" fontWeight={500}>Click to upload image</Typography>
                  <Typography variant="body2" color="text.secondary">JPG, PNG up to 5MB. Recommended: 16:9 aspect ratio</Typography>
                </Box>
              )}
              <input
                id="event-image-input"
                type="file"
                accept="image/*"
                onChange={onImageChange}
                style={{ display: 'none' }}
              />
            </Box>
            {imagePreview && (
              <Button variant="text" size="small" onClick={(e) => { e.stopPropagation(); onImageChange({ target: { files: [null] } }); setImagePreview(''); setImageFile(null); }} sx={{ mt: 1 }} startIcon={<DeleteIcon />}>
                Remove Image
              </Button>
            )}
          </Box>
        </Grid>
        <Grid item xs={12}>
          <Divider sx={{ my: 3 }} />
        </Grid>
        <Grid item xs={12}>
          <Typography variant="subtitle1" fontWeight={600} gutterBottom>
            Event Settings
          </Typography>
          <FormControlLabel
            control={
              <Switch
                checked={formData.isFeatured}
                onChange={(e) => onChange('isFeatured', e.target.checked)}
                color="primary"
                size="small"
              />
            }
            label={
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.5 }}>
                <Typography variant="body1">Feature this event</Typography>
                <Typography variant="caption" color="text.secondary">
                  Show on homepage and highlight in event listings
                </Typography>
              </Box>
            }
          />
        </Grid>
        <Grid item xs={12}>
          <FormControlLabel
            control={
              <Checkbox
                checked={true}
                color="primary"
                disabled
              />
            }
            label={
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.5 }}>
                <Typography variant="body1">Allow registration</Typography>
                <Typography variant="caption" color="text.secondary">
                  Students can register for this event (always enabled)
                </Typography>
              </Box>
            }
          />
        </Grid>
      </Grid>
    </Box>
  )
}

// Event Preview Component
function EventPreview({ formData, imagePreview, isEditing }) {
  const previewImage = imagePreview || 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&q=80'

  return (
    <Paper elevation={3} sx={{ p: 0, borderRadius: 3, overflow: 'hidden', position: 'sticky', top: 100, height: 'fit-content' }}>
      <Box sx={{ position: 'relative', height: 220 }}>
        <img src={previewImage} alt="Preview" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        <Box sx={{ position: 'absolute', top: 12, right: 12, display: 'flex', gap: 1 }}>
          {formData.isFeatured && <Chip label="Featured" icon={<StarIcon />} size="small" color="warning" variant="filled" />}
          <Chip label={formData.category} size="small" variant="outlined" color="primary" />
        </Box>
      </Box>
      <Box sx={{ p: 3 }}>
        <Typography variant="h6" fontWeight={700} gutterBottom>
          {formData.title || 'Event Title'}
        </Typography>
        <Typography variant="body2" color="text.secondary" gutterBottom>
          {formData.organizer || 'Organizer'}
        </Typography>
        <Divider sx={{ my: 2 }} />
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1.5 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <Box sx={{ p: 1, borderRadius: 1, bgcolor: 'primary.light', color: 'primary.main' }}>
              <CalendarMonth fontSize="small" />
            </Box>
            <Box>
              <Typography variant="caption" color="text.secondary">Date</Typography>
              <Typography variant="body2" fontWeight={500}>{formData.date ? formatDate(formData.date) : 'Not set'}</Typography>
            </Box>
          </Box>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <Box sx={{ p: 1, borderRadius: 1, bgcolor: 'primary.light', color: 'primary.main' }}>
              <AccessTime fontSize="small" />
            </Box>
            <Box>
              <Typography variant="caption" color="text.secondary">Time</Typography>
              <Typography variant="body2" fontWeight={500}>
                {formData.time || '--:--'} - {formData.endTime || '--:--'}
              </Typography>
            </Box>
          </Box>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <Box sx={{ p: 1, borderRadius: 1, bgcolor: 'primary.light', color: 'primary.main' }}>
              <LocationOn fontSize="small" />
            </Box>
            <Box>
              <Typography variant="caption" color="text.secondary">Location</Typography>
              <Typography variant="body2" fontWeight={500}>{formData.location || 'Not set'}</Typography>
            </Box>
          </Box>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <Box sx={{ p: 1, borderRadius: 1, bgcolor: 'primary.light', color: 'primary.main' }}>
              <People fontSize="small" />
            </Box>
            <Box>
              <Typography variant="caption" color="text.secondary">Capacity</Typography>
              <Typography variant="body2" fontWeight={500}>{formData.capacity || 0} attendees</Typography>
            </Box>
          </Box>
        </Box>
        {formData.tags.length > 0 && (
          <Box sx={{ mt: 2 }}>
            <Typography variant="caption" color="text.secondary" gutterBottom>Tags</Typography>
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
              {formData.tags.slice(0, 5).map(tag => (
                <Chip key={tag} label={tag} size="small" variant="outlined" color="default" />
              ))}
              {formData.tags.length > 5 && (
                <Chip label={`+${formData.tags.length - 5} more`} size="small" variant="outlined" color="default" />
              )}
            </Box>
          </Box>
        )}
      </Box>
    </Paper>
  )
}

// Need imports
import { ArrowForward } from '@mui/icons-material'
import { Description as DescriptionIcon, People as PeopleIcon, PhotoCamera as PhotoCameraIcon, Tag as TagIcon, Delete as DeleteIcon, CalendarMonth as CalendarMonthIcon, AccessTime as AccessTimeIcon, LocationOn as LocationOnIcon, Star as StarIcon } from '@mui/material'

function formatDate(dateString) {
  const date = new Date(dateString)
  return date.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' })
}

export default AddEditEvent