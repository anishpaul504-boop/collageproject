import React, { useState, useEffect, useMemo } from 'react'
import { useSearchParams, Link } from 'react-router-dom'
import {
  Box, Grid, Card, CardMedia, CardContent, Typography, Button,
  Chip, TextField, InputAdornment, IconButton, Menu, MenuItem,
  ListItemIcon, ListItemText, Divider, Paper, Pagination,
  Select, FormControl, InputLabel, Skeleton, CircularProgress
} from '@mui/material'
import {
  Search as SearchIcon, FilterList as FilterIcon, CalendarMonth,
  LocationOn, People, ExpandMore, ChevronLeft, ChevronRight,
  Star, Event as EventIcon,
  Business as BusinessIcon, Favorite as FavoriteIcon, Code as CodeIcon,
  Public as PublicIcon, School as SchoolIcon, MusicNote as MusicNoteIcon,
  Check as CheckIcon
} from '@mui/icons-material'
import { useEvents } from '../context/EventContext'
import { useAuth } from '../context/AuthContext'
import LoadingSpinner from '../components/LoadingSpinner'

const categoryIcons = {
  Social: <People color="primary" />,
  Career: <BusinessIcon color="secondary" />,
  Wellness: <FavoriteIcon color="error" />,
  Technology: <CodeIcon color="info" />,
  Cultural: <PublicIcon color="success" />,
  Academic: <SchoolIcon color="warning" />,
  Entertainment: <MusicNoteIcon color="secondary" />,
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

function AllEvents() {
  const [searchParams, setSearchParams] = useSearchParams()
  const { filteredEvents, categories, tags, loading, setSearchQuery, setSelectedCategory, setSelectedTag, searchQuery, selectedCategory, selectedTag } = useEvents()
  const { isAuthenticated } = useAuth()
  const [currentPage, setCurrentPage] = useState(1)
  const [sortBy, setSortBy] = useState('date')

  const eventsPerPage = 9

  // Initialize from URL params
  useEffect(() => {
    const search = searchParams.get('search')
    const category = searchParams.get('category')
    const tag = searchParams.get('tag')

    if (search) setSearchQuery(search)
    if (category && category !== 'all') setSelectedCategory(category)
    if (tag && tag !== 'all') setSelectedTag(tag)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // Update URL when filters change
  useEffect(() => {
    const params = new URLSearchParams()
    if (searchQuery) params.set('search', searchQuery)
    if (selectedCategory !== 'all') params.set('category', selectedCategory)
    if (selectedTag !== 'all') params.set('tag', selectedTag)
    setSearchParams(params, { replace: true })
    setCurrentPage(1)
  }, [searchQuery, selectedCategory, selectedTag, setSearchParams])

  // Sort events
  const sortedEvents = useMemo(() => {
    const events = [...filteredEvents]
    switch (sortBy) {
      case 'date':
        return events.sort((a, b) => new Date(a.date) - new Date(b.date))
      case 'date-desc':
        return events.sort((a, b) => new Date(b.date) - new Date(a.date))
      case 'popularity':
        return events.sort((a, b) => b.registeredCount - a.registeredCount)
      case 'title':
        return events.sort((a, b) => a.title.localeCompare(b.title))
      default:
        return events
    }
  }, [filteredEvents, sortBy])

  // Pagination
  const totalPages = Math.ceil(sortedEvents.length / eventsPerPage)
  const paginatedEvents = sortedEvents.slice(
    (currentPage - 1) * eventsPerPage,
    currentPage * eventsPerPage
  )

  const handleFilterChange = (key, value) => {
    if (key === 'category') setSelectedCategory(value)
    else if (key === 'tag') setSelectedTag(value)
  }

  const clearFilters = () => {
    setSearchQuery('')
    setSelectedCategory('all')
    setSelectedTag('all')
  }

  const hasActiveFilters = searchQuery || selectedCategory !== 'all' || selectedTag !== 'all'

  if (loading) {
    return (
      <Box>
        <PageHeader />
        <Grid container spacing={3}>
          {[...Array(9)].map((_, i) => (
            <Grid item xs={12} sm={6} lg={4} key={i}>
              <EventCardSkeleton />
            </Grid>
          ))}
        </Grid>
      </Box>
    )
  }

  return (
    <Box>
      {/* Page Header */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h3" fontWeight={700} gutterBottom>
          All Events
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Discover upcoming campus events and find your next experience
        </Typography>
      </Box>

      {/* Filters Bar */}
      <Paper elevation={0} sx={{ p: 3, mb: 3, border: '1px solid #e2e8f0', borderRadius: 2, background: '#fafafa' }}>
        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2, alignItems: 'flex-end', mb: 2 }}>
          <Box sx={{ flex: 1, minWidth: 280 }}>
            <TextField
              fullWidth
              placeholder="Search events..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              size="small"
              variant="outlined"
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchIcon color="action" />
                  </InputAdornment>
                )
              }}
              label="Search"
            />
          </Box>

          <Box sx={{ minWidth: 200 }}>
            <FormControl fullWidth size="small" variant="outlined">
              <InputLabel>Category</InputLabel>
              <Select
                value={selectedCategory}
                label="Category"
                onChange={(e) => handleFilterChange('category', e.target.value)}
              >
                {categories.map((cat) => (
                  <MenuItem key={cat} value={cat}>
                    {cat === 'all' ? 'All Categories' : cat}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </Box>

          <Box sx={{ minWidth: 200 }}>
            <FormControl fullWidth size="small" variant="outlined">
              <InputLabel>Tags</InputLabel>
              <Select
                value={selectedTag}
                label="Tags"
                onChange={(e) => handleFilterChange('tag', e.target.value)}
              >
                {tags.map((tag) => (
                  <MenuItem key={tag} value={tag}>
                    {tag === 'all' ? 'All Tags' : tag}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </Box>

          <Box sx={{ minWidth: 180 }}>
            <FormControl fullWidth size="small" variant="outlined">
              <InputLabel>Sort By</InputLabel>
              <Select
                value={sortBy}
                label="Sort By"
                onChange={(e) => setSortBy(e.target.value)}
              >
                <MenuItem value="date">Date (Upcoming)</MenuItem>
                <MenuItem value="date-desc">Date (Latest First)</MenuItem>
                <MenuItem value="popularity">Most Popular</MenuItem>
                <MenuItem value="title">Alphabetical</MenuItem>
              </Select>
            </FormControl>
          </Box>
        </Box>

        {/* Active Filters */}
        {hasActiveFilters && (
          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, alignItems: 'center' }}>
            <Typography variant="body2" color="text.secondary" sx={{ mr: 1 }}>Active filters:</Typography>
            {searchQuery && (
              <Chip label={`Search: "${searchQuery}"`} onDelete={() => setSearchQuery('')} size="small" variant="outlined" />
            )}
            {selectedCategory !== 'all' && (
              <Chip label={`Category: ${selectedCategory}`} onDelete={() => setSelectedCategory('all')} size="small" variant="outlined" />
            )}
            {selectedTag !== 'all' && (
              <Chip label={`Tag: ${selectedTag}`} onDelete={() => setSelectedTag('all')} size="small" variant="outlined" />
            )}
            <Button size="small" variant="text" onClick={clearFilters} sx={{ ml: 1, color: 'text.secondary' }}>
              Clear all
            </Button>
          </Box>
        )}
      </Paper>

      {/* Results Info */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3, flexWrap: 'wrap', gap: 2 }}>
        <Typography variant="body1" color="text.secondary">
          Showing <strong>{paginatedEvents.length}</strong> of <strong>{sortedEvents.length}</strong> events
        </Typography>
      </Box>

      {/* Events Grid */}
      {sortedEvents.length > 0 ? (
        <>
          <Grid container spacing={3}>
            {paginatedEvents.map((event) => (
              <Grid item xs={12} sm={6} lg={4} key={event.id}>
                <EventCard event={event} />
              </Grid>
            ))}
          </Grid>

          {totalPages > 1 && (
            <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
              <Pagination
                count={totalPages}
                page={currentPage}
                onChange={(_, value) => setCurrentPage(value)}
                color="primary"
                showFirstButton
                showLastButton
                boundaryCount={1}
                siblingCount={1}
              />
            </Box>
          )}
        </>
      ) : (
        <EmptyState
          icon={searchQuery ? <SearchIcon sx={{ fontSize: 64, color: 'text.disabled' }} /> : <EventIcon sx={{ fontSize: 64, color: 'text.disabled' }} />}
          title={searchQuery ? 'No events found' : 'No events available'}
          description={searchQuery
            ? `No events match "${searchQuery}". Try adjusting your search or filters.`
            : 'There are no events at the moment. Check back soon!'}
          action={hasActiveFilters ? { label: 'Clear Filters', onClick: clearFilters } : null}
        />
      )}
    </Box>
  )
}

function PageHeader() {
  return (
    <Box sx={{ mb: 4 }}>
      <Typography variant="h3" fontWeight={700} gutterBottom>
        All Events
      </Typography>
      <Typography variant="body1" color="text.secondary">
        Discover upcoming campus events and find your next experience
      </Typography>
    </Box>
  )
}

function EventCard({ event }) {
  const { user } = useAuth()
  const { registerForEvent, isUserRegistered } = useEvents()
  const [registering, setRegistering] = useState(false)

  const Icon = categoryIcons[event.category] ? categoryIcons[event.category].type : EventIcon
  const color = categoryColors[event.category] || 'primary'
  const isFull = event.registeredCount >= event.capacity
  const fillPercent = (event.registeredCount / event.capacity) * 100
  const registered = user && isUserRegistered(event.id, user.id.toString())

  const handleRegister = async () => {
    if (!user) return
    setRegistering(true)
    try {
      registerForEvent(event.id, user.id.toString(), user.name, user.email)
    } finally {
      setRegistering(false)
    }
  }

  return (
    <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column', transition: 'all 0.3s', '&:hover': { transform: 'translateY(-4px)', boxShadow: 8 } }}>
      <CardMedia
        component="img"
        image={event.image}
        alt={event.title}
        sx={{ height: 180, objectFit: 'cover' }}
        title={event.title}
      />
      <CardContent sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column', p: 2 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', mb: 1 }}>
          <Chip label={event.category} icon={<Icon fontSize="small" />} size="small" color={color} variant="outlined" sx={{ fontWeight: 500 }} />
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
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
            <Typography variant="caption" color="text.secondary">
              {event.registeredCount} / {event.capacity}
            </Typography>
            <Typography variant="caption" color={isFull ? 'error.main' : 'success.main'} fontWeight={600}>
              {isFull ? 'Full' : `${Math.round(fillPercent)}%`}
            </Typography>
          </Box>
          <Box sx={{ height: 6, borderRadius: 3, backgroundColor: '#e2e8f0', overflow: 'hidden', mb: 1.5 }}>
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
          <Button
            fullWidth
            variant={registered ? 'outlined' : 'contained'}
            color={registered ? 'success' : 'primary'}
            disabled={isFull || registered || registering || !user}
            onClick={handleRegister}
            startIcon={registering ? <CircularProgress size={18} color="inherit" /> : (registered ? <CheckIcon /> : <EventIcon />)}
            sx={{ py: 1 }}
          >
            {registering ? 'Registering...' : (registered ? 'Registered' : (isFull ? 'Event Full' : 'Register Now'))}
          </Button>
          {!user && (
            <Typography variant="caption" color="text.secondary" textAlign="center" sx={{ display: 'block', mt: 1 }}>
              <Link to="/login" style={{ color: '#2563eb', fontWeight: 500 }}>Log in</Link> to register
            </Typography>
          )}
        </Box>
      </CardContent>
    </Card>
  )
}

function EventCardSkeleton() {
  return (
    <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      <Skeleton variant="rectangular" height={180} />
      <CardContent sx={{ p: 2, flexGrow: 1, display: 'flex', flexDirection: 'column' }}>
        <Skeleton variant="rectangular" width="40%" height={24} sx={{ mb: 1 }} />
        <Skeleton variant="rectangular" width="80%" height={28} sx={{ mb: 1 }} />
        <Skeleton variant="rectangular" width="100%" height={16} sx={{ mb: 0.5 }} />
        <Skeleton variant="rectangular" width="100%" height={16} sx={{ mb: 1.5 }} />
        <Divider sx={{ mb: 1.5 }} />
        <Skeleton variant="rectangular" width="60%" height={14} sx={{ mb: 1 }} />
        <Skeleton variant="rectangular" width="70%" height={14} sx={{ mb: 1.5 }} />
        <Skeleton variant="rectangular" width="100%" height={6} sx={{ mb: 1.5, borderRadius: 3 }} />
        <Skeleton variant="rectangular" width="100%" height={40} />
      </CardContent>
    </Card>
  )
}

function EmptyState({ icon, title, description, action }) {
  return (
    <Box sx={{ textAlign: 'center', py: 8, px: 3 }}>
      <Box sx={{ mb: 3, color: 'text.disabled' }}>{icon}</Box>
      <Typography variant="h5" fontWeight={600} gutterBottom color="text.secondary">
        {title}
      </Typography>
      <Typography variant="body1" color="text.secondary" sx={{ maxWidth: 400, mx: 'auto', mb: 3 }}>
        {description}
      </Typography>
      {action && (
        <Button variant="outlined" onClick={action.onClick} startIcon={<FilterIcon />}>
          {action.label}
        </Button>
      )}
    </Box>
  )
}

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

export default AllEvents