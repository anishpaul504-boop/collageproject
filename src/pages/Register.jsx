import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  Box, Card, CardContent, Typography, Button, TextField,
  FormControl, InputLabel, Select, MenuItem, FormControlLabel,
  Checkbox, Alert, CircularProgress, Paper, Divider, Grid
} from '@mui/material'
import { Email as EmailIcon, Lock as LockIcon, Person, Visibility, VisibilityOff, BadgeCheck } from '@mui/icons-material'
import { useAuth } from '../context/AuthContext'

function Register() {
  const navigate = useNavigate()
  const { register } = useAuth()
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    role: 'student'
  })
  const [showPassword, setShowPassword] = useState(false)
  const [agreeTerms, setAgreeTerms] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' })

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }))
    if (error) setError('')
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')

    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match')
      return
    }

    if (formData.password.length < 6) {
      setError('Password must be at least 6 characters')
      return
    }

    if (!agreeTerms) {
      setError('You must agree to the terms and conditions')
      return
    }

    setLoading(true)
    try {
      const result = register(formData.name, formData.email, formData.password, formData.role)
      if (result.success) {
        setSnackbar({ open: true, message: 'Account created successfully!', severity: 'success' })
        setTimeout(() => {
          const redirect = result.user.role === 'admin' ? '/admin' : '/dashboard'
          navigate(redirect)
        }, 1000)
      } else {
        setError(result.error)
      }
    } finally {
      setLoading(false)
    }
  }

  return (
    <Box sx={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', py: 4, px: 2 }}>
      <Paper elevation={3} sx={{ width: '100%', maxWidth: 480, p: { xs: 3, md: 4 }, borderRadius: 3 }}>
        {/* Header */}
        <Box sx={{ textAlign: 'center', mb: 4 }}>
          <Link to="/" sx={{ textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: 1, mb: 3 }}>
            <Box sx={{ p: 1, borderRadius: 2, bgcolor: 'primary.main', color: 'white' }}>
              <CalendarMonthIcon fontSize={32} />
            </Box>
          </Link>
          <Typography variant="h4" fontWeight={700} gutterBottom>
            Create Account
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Join CampusEvents and start discovering events
          </Typography>
        </Box>

        {/* Error */}
        {error && (
          <Alert severity="error" sx={{ mb: 3 }} onClose={() => setError('')}>
            {error}
          </Alert>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit}>
          <Grid container spacing={2}>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Full Name"
                value={formData.name}
                onChange={(e) => handleChange('name', e.target.value)}
                required
                autoComplete="name"
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <Person color="action" />
                    </InputAdornment>
                  )
                }}
              />
            </Grid>

            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Email Address"
                type="email"
                value={formData.email}
                onChange={(e) => handleChange('email', e.target.value)}
                required
                autoComplete="email"
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <EmailIcon color="action" />
                    </InputAdornment>
                  )
                }}
              />
            </Grid>

            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Password"
                type={showPassword ? 'text' : 'password'}
                value={formData.password}
                onChange={(e) => handleChange('password', e.target.value)}
                required
                autoComplete="new-password"
                helperText={formData.password.length > 0 && formData.password.length < 6 ? 'Must be at least 6 characters' : ''}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <LockIcon color="action" />
                    </InputAdornment>
                  ),
                  endAdornment: (
                    <InputAdornment position="end">
                      <IconButton
                        onClick={() => setShowPassword(!showPassword)}
                        edge="end"
                        aria-label="Toggle password visibility"
                      >
                        {showPassword ? <VisibilityOff /> : <Visibility />}
                      </IconButton>
                    </InputAdornment>
                  )
                }}
              />
            </Grid>

            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Confirm Password"
                type={showPassword ? 'text' : 'password'}
                value={formData.confirmPassword}
                onChange={(e) => handleChange('confirmPassword', e.target.value)}
                required
                autoComplete="new-password"
                error={formData.confirmPassword && formData.password !== formData.confirmPassword}
                helperText={formData.confirmPassword && formData.password !== formData.confirmPassword ? 'Passwords do not match' : ''}
                InputProps={{
                  startAdornment: (
                    <InputAdornment position="start">
                      <LockIcon color="action" />
                    </InputAdornment>
                  )
                }}
              />
            </Grid>

            <Grid item xs={12}>
              <FormControl fullWidth variant="outlined" sx={{ mt: 1 }}>
                <InputLabel>Register As</InputLabel>
                <Select
                  value={formData.role}
                  label="Register As"
                  onChange={(e) => handleChange('role', e.target.value)}
                >
                  <MenuItem value="student">
                    <BadgeCheckIcon sx={{ mr: 1, color: 'success.main' }} /> Student
                  </MenuItem>
                  <MenuItem value="admin">
                    <AdminPanelSettingsIcon sx={{ mr: 1, color: 'secondary.main' }} /> Administrator
                  </MenuItem>
                </Select>
              </FormControl>
            </Grid>

            <Grid item xs={12}>
              <FormControlLabel
                control={
                  <Checkbox
                    checked={agreeTerms}
                    onChange={(e) => setAgreeTerms(e.target.checked)}
                    color="primary"
                    size="small"
                  />
                }
                label={
                  <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.5 }}>
                    <Typography variant="body2">
                      I agree to the{' '}
                      <Link to="/terms" variant="body2">Terms & Conditions</Link>{' '}
                      and{' '}
                      <Link to="/privacy" variant="body2">Privacy Policy</Link>
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      I consent to receive event communications and updates.
                    </Typography>
                  </Box>
                }
              />
            </Grid>

            <Grid item xs={12} sx={{ mt: 1 }}>
              <Button
                type="submit"
                fullWidth
                variant="contained"
                size="large"
                disabled={loading}
                startIcon={loading ? <CircularProgress size={20} color="inherit" /> : <BadgeCheckIcon />}
                sx={{ py: 1.5 }}
              >
                {loading ? 'Creating Account...' : 'Create Account'}
              </Button>
            </Grid>
          </Grid>
        </form>

        {/* Divider */}
        <Divider sx={{ my: 3 }}>already have an account?</Divider>

        {/* Login Link */}
        <Box sx={{ textAlign: 'center' }}>
          <Button component={Link} to="/login" variant="outlined" fullWidth startIcon={<LoginIcon />}>
            Sign In
          </Button>
        </Box>

        {/* Benefits */}
        <Box sx={{ mt: 4, p: 3, borderRadius: 2, background: 'linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%)' }}>
          <Typography variant="subtitle1" fontWeight={600} gutterBottom textAlign="center">
            Why Join CampusEvents?
          </Typography>
          <Grid container spacing={2} sx={{ mt: 2 }}>
            <Grid item xs={6}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <Box sx={{ p: 0.5, borderRadius: 1, bgcolor: 'primary.light', color: 'primary.main' }}>
                  <EventIcon fontSize="small" />
                </Box>
                <Typography variant="caption">Discover Events</Typography>
              </Box>
            </Grid>
            <Grid item xs={6}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <Box sx={{ p: 0.5, borderRadius: 1, bgcolor: 'success.light', color: 'success.main' }}>
                  <CheckIcon fontSize="small" />
                </Box>
                <Typography variant="caption">Easy Registration</Typography>
              </Box>
            </Grid>
            <Grid item xs={6}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <Box sx={{ p: 0.5, borderRadius: 1, bgcolor: 'info.light', color: 'info.main' }}>
                  <CalendarMonthIcon fontSize="small" />
                </Box>
                <Typography variant="caption">Personal Calendar</Typography>
              </Box>
            </Grid>
            <Grid item xs={6}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <Box sx={{ p: 0.5, borderRadius: 1, bgcolor: 'warning.light', color: 'warning.main' }}>
                  <NotificationsIcon fontSize="small" />
                </Box>
                <Typography variant="caption">Reminders</Typography>
              </Box>
            </Grid>
          </Grid>
        </Box>
      </Paper>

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

// Need imports
import { CalendarMonth as CalendarMonthIcon, Event as EventIcon, Check as CheckIcon, Notifications as NotificationsIcon, BadgeCheck as BadgeCheckIcon, AdminPanelSettings as AdminPanelSettingsIcon, Login as LoginIcon, InputAdornment, IconButton, Visibility, VisibilityOff, Snackbar, Alert } from '@mui/material'

export default Register