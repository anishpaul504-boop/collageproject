import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Box, Grid, Card, CardContent, Typography, Button, Chip,
  Paper, Table, TableBody, TableCell, TableContainer, TableHead,
  TableRow, TablePagination, TableSortLabel, IconButton, TextField,
  InputAdornment, Dialog, DialogTitle, DialogContent, DialogActions,
  Alert, CircularProgress, Tooltip, Avatar
} from '@mui/material'
import {
  Add as AddIcon, Edit as EditIcon, Delete as DeleteIcon,
  Visibility as ViewIcon, Search as SearchIcon, FilterList,
  Download as ExportIcon, Event as EventIcon, CalendarMonth,
  People, TrendingUp, ArrowUpward, ArrowDownward,
  CheckCircle, Cancel, ContentCopy, MoreVert
} from '@mui/icons-material'
import { useEvents } from '../context/EventContext'
import { useAuth } from '../context/AuthContext'

function AdminDashboard() {
  const { user } = useAuth()
  const { events, stats, deleteEvent, getEventById } = useEvents()
  const [search, setSearch] = useState('')
  const [page, setPage] = useState(0)
  const [rowsPerPage, setRowsPerPage] = useState(10)
  const [order, setOrder] = useState('desc')
  const [orderBy, setOrderBy] = useState('date')
  const [selectedEvents, setSelectedEvents] = useState([])
  const [deleteDialog, setDeleteDialog] = useState({ open: false, event: null })
  const [deleting, setDeleting] = useState(false)
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' })

  const handleRequestSort = (property) => {
    const isAsc = orderBy === property && order === 'asc'
    setOrder(isAsc ? 'desc' : 'asc')
    setOrderBy(property)
  }

  const handleSelectAllClick = (event) => {
    if (event.target.checked) {
      setSelectedEvents(filteredEvents.map((e) => e.id))
    } else {
      setSelectedEvents([])
    }
  }

  const handleClick = (id) => {
    const selectedIndex = selectedEvents.indexOf(id)
    let newSelected = []
    if (selectedIndex === -1) {
      newSelected = newSelected.concat(selectedEvents, id)
    } else if (selectedIndex === 0) {
      newSelected = newSelected.concat(selectedEvents.slice(1))
    } else if (selectedIndex === selectedEvents.length - 1) {
      newSelected = newSelected.concat(selectedEvents.slice(0, -1))
    } else if (selectedIndex > 0) {
      newSelected = newSelected.concat(
        selectedEvents.slice(0, selectedIndex),
        selectedEvents.slice(selectedIndex + 1)
      )
    }
    setSelectedEvents(newSelected)
  }

  // Filter events based on search
  const filteredEvents = events.filter(event =>
    event.title.toLowerCase().includes(search.toLowerCase()) ||
    event.category.toLowerCase().includes(search.toLowerCase()) ||
    event.location.toLowerCase().includes(search.toLowerCase()) ||
    event.organizer.toLowerCase().includes(search.toLowerCase())
  )

  // Sort events
  const sortedEvents = [...filteredEvents].sort((a, b) => {
    let comparison = 0
    if (orderBy === 'date') {
      comparison = new Date(a.date).getTime() - new Date(b.date).getTime()
    } else if (orderBy === 'title') {
      comparison = a.title.localeCompare(b.title)
    } else if (orderBy === 'registrations') {
      comparison = a.registeredCount - b.registeredCount
    } else if (orderBy === 'capacity') {
      comparison = a.capacity - b.capacity
    }
    return order === 'asc' ? comparison : -comparison
  })

  // Paginate
  const paginatedEvents = sortedEvents.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage)

  const handleDelete = async (eventId) => {
    setDeleting(true)
    try {
      deleteEvent(eventId)
      setSnackbar({ open: true, message: 'Event deleted successfully', severity: 'success' })
    } catch (error) {
      setSnackbar({ open: true, message: 'Failed to delete event', severity: 'error' })
    } finally {
      setDeleting(false)
      setDeleteDialog({ open: false, event: null })
      setSelectedEvents([])
    }
  }

  const handleBulkDelete = async () => {
    setDeleting(true)
    try {
      selectedEvents.forEach(id => deleteEvent(id))
      setSnackbar({ open: true, message: `${selectedEvents.length} events deleted successfully`, severity: 'success' })
    } catch (error) {
      setSnackbar({ open: true, message: 'Failed to delete events', severity: 'error' })
    } finally {
      setDeleting(false)
      setDeleteDialog({ open: false, event: null })
      setSelectedEvents([])
    }
  }

  const formatDate = (dateString) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
  }

  const getFillPercent = (event) => {
    return event.capacity > 0 ? Math.round((event.registeredCount / event.capacity) * 100) : 0
  }

  const getStatusColor = (percent) => {
    if (percent >= 100) return 'error'
    if (percent >= 75) return 'warning'
    if (percent >= 50) return 'info'
    return 'success'
  }

  return (
    <Box>
      {/* Header */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 2, mb: 4 }}>
        <Box>
          <Typography variant="h3" fontWeight={700} gutterBottom>
            Admin Dashboard
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Manage campus events and view analytics
          </Typography>
        </Box>
        <Box sx={{ display: 'flex', gap: 2 }}>
          <Button variant="outlined" startIcon={<ExportIcon />}>
            Export Report
          </Button>
          <Button component={Link} to="/admin/events/new" variant="contained" startIcon={<AddIcon />}>
            Create Event
          </Button>
        </Box>
      </Box>

      {/* Stats Cards */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            label="Total Events"
            value={stats.totalEvents}
            icon={<EventIcon />}
            color="primary"
            trend={'+12%'}
            trendLabel="vs last month"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            label="Upcoming Events"
            value={stats.upcomingEventsCount}
            icon={<CalendarMonth />}
            color="success"
            trend={'+5%'}
            trendLabel="vs last month"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            label="Total Registrations"
            value={stats.totalRegistrations.toLocaleString()}
            icon={<People />}
            color="info"
            trend={'+23%'}
            trendLabel="vs last month"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            label="Avg Fill Rate"
            value={`${stats.avgFillRate}%`}
            icon={<TrendingUp />}
            color="warning"
            trend={stats.avgFillRate > 60 ? '+2%' : '-1%'}
            trendLabel="vs last month"
          />
        </Grid>
      </Grid>

      {/* Events Table */}
      <Paper elevation={0} sx={{ border: '1px solid #e2e8f0', borderRadius: 2, overflow: 'hidden' }}>
        {/* Toolbar */}
        <Box sx={{ p: 2, borderBottom: 1, borderColor: 'divider', display: 'flex', flexWrap: 'wrap', gap: 2, alignItems: 'center', justifyContent: 'space-between' }}>
          <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap', alignItems: 'center' }}>
            {selectedEvents.length > 0 && (
              <Typography variant="body1" color="primary.main" fontWeight={500}>
                {selectedEvents.length} selected
              </Typography>
            )}
            <TextField
              placeholder="Search events..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              size="small"
              variant="outlined"
              sx={{ width: 300 }}
              InputProps={{
                startAdornment: <InputAdornment position="start"><SearchIcon color="action" /></InputAdornment>
              }}
            />
          </Box>
          {selectedEvents.length > 0 && (
            <Button variant="outlined" color="error" startIcon={<DeleteIcon />} onClick={() => setDeleteDialog({ open: true, event: null })}>
              Delete Selected
            </Button>
          )}
        </Box>

        {/* Table */}
        <TableContainer sx={{ maxHeight: 600 }}>
          <Table stickyHeader>
            <TableHead>
              <TableRow sx={{ '& .MuiTableCell-head': { fontWeight: 600, fontSize: '0.875rem' } }}>
                <TableCell padding="checkbox">
                  <Checkbox
                    indeterminate={selectedEvents.length > 0 && selectedEvents.length < paginatedEvents.length}
                    checked={selectedEvents.length > 0 && selectedEvents.length === paginatedEvents.length}
                    onChange={handleSelectAllClick}
                    color="primary"
                  />
                </TableCell>
                <TableCell>
                  <TableSortLabel active={orderBy === 'title'} direction={orderBy === 'title' ? order : 'asc'} onClick={() => handleRequestSort('title')}>
                    Event
                  </TableSortLabel>
                </TableCell>
                <TableCell>
                  <TableSortLabel active={orderBy === 'date'} direction={orderBy === 'date' ? order : 'asc'} onClick={() => handleRequestSort('date')}>
                    Date
                  </TableSortLabel>
                </TableCell>
                <TableCell>
                  <TableSortLabel active={orderBy === 'category'} direction={orderBy === 'category' ? order : 'asc'} onClick={() => handleRequestSort('category')}>
                    Category
                  </TableSortLabel>
                </TableCell>
                <TableCell>
                  <TableSortLabel active={orderBy === 'registrations'} direction={orderBy === 'registrations' ? order : 'asc'} onClick={() => handleRequestSort('registrations')}>
                    Registrations
                  </TableSortLabel>
                </TableCell>
                <TableCell align="right">
                  <TableSortLabel active={orderBy === 'capacity'} direction={orderBy === 'capacity' ? order : 'asc'} onClick={() => handleRequestSort('capacity')}>
                    Capacity
                  </TableSortLabel>
                </TableCell>
                <TableCell align="center">Fill Rate</TableCell>
                <TableCell align="center">Status</TableCell>
                <TableCell align="right">Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {paginatedEvents.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={10} align="center" sx={{ py: 6 }}>
                    <Box sx={{ textAlign: 'center', color: 'text.secondary' }}>
                      <EventIcon sx={{ fontSize: 48, mb: 2, opacity: 0.3 }} />
                      <Typography variant="h6" gutterBottom>No events found</Typography>
                      <Typography variant="body2">{search ? 'Try adjusting your search' : 'Create your first event to get started'}</Typography>
                    </Box>
                  </TableCell>
                </TableRow>
              ) : (
                paginatedEvents.map((event, index) => {
                  const fillPercent = getFillPercent(event)
                  const isSelected = selectedEvents.includes(event.id)
                  const isPast = new Date(event.date) < new Date()

                  return (
                    <TableRow
                      key={event.id}
                      hover
                      selected={isSelected}
                      sx={{ '& .MuiTableCell-root': { borderBottom: index === paginatedEvents.length - 1 ? 'none' : '1px solid #e2e8f0' } }}
                    >
                      <TableCell padding="checkbox">
                        <Checkbox
                          checked={isSelected}
                          onClick={(e) => { e.stopPropagation(); handleClick(event.id) }}
                          color="primary"
                        />
                      </TableCell>
                      <TableCell>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                          <Box sx={{ width: 48, height: 48, borderRadius: 1, overflow: 'hidden', flexShrink: 0 }}>
                            <img src={event.image} alt={event.title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                          </Box>
                          <Box>
                            <Typography variant="body2" fontWeight={600} sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
                              {event.title}
                              {event.isFeatured && <StarIcon fontSize="small" color="warning" />}
                            </Typography>
                            <Typography variant="caption" color="text.secondary">
                              {event.organizer}
                            </Typography>
                          </Box>
                        </Box>
                      </TableCell>
                      <TableCell>
                        <Typography variant="body2">{formatDate(event.date)}</Typography>
                        <Typography variant="caption" color="text.secondary">{event.time}</Typography>
                      </TableCell>
                      <TableCell>
                        <Chip label={event.category} size="small" variant="outlined" color="primary" />
                      </TableCell>
                      <TableCell>
                        <Typography variant="body2" fontWeight={500}>{event.registeredCount}</Typography>
                      </TableCell>
                      <TableCell align="right">
                        <Typography variant="body2" color="text.secondary">{event.capacity}</Typography>
                      </TableCell>
                      <TableCell align="center">
                        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 1 }}>
                          <Box sx={{ width: 60, height: 6, borderRadius: 3, backgroundColor: '#e2e8f0', overflow: 'hidden' }}>
                            <Box
                              sx={{
                                height: '100%',
                                width: `${fillPercent}%`,
                                borderRadius: 3,
                                background: fillPercent >= 100
                                  ? 'linear-gradient(90deg, #ef4444, #f87171)'
                                  : 'linear-gradient(90deg, #2563eb, #3b82f6)'
                              }}
                            />
                          </Box>
                          <Typography variant="caption" fontWeight={600} color={getStatusColor(fillPercent) + '.main'}>
                            {fillPercent}%
                          </Typography>
                        </Box>
                      </TableCell>
                      <TableCell align="center">
                        <Chip
                          label={isPast ? 'Completed' : fillPercent >= 100 ? 'Full' : fillPercent >= 75 ? 'Filling Fast' : 'Open'}
                          size="small"
                          variant="outlined"
                          color={isPast ? 'default' : fillPercent >= 100 ? 'error' : fillPercent >= 75 ? 'warning' : 'success'}
                        />
                      </TableCell>
                      <TableCell align="right">
                        <Tooltip title="View Details">
                          <IconButton size="small" component={Link} to={`/events/${event.id}`} color="primary">
                            <ViewIcon />
                          </IconButton>
                        </Tooltip>
                        <Tooltip title="Edit Event">
                          <IconButton size="small" component={Link} to={`/admin/events/edit/${event.id}`} color="primary">
                            <EditIcon />
                          </IconButton>
                        </Tooltip>
                        <Tooltip title="Delete Event">
                          <IconButton size="small" onClick={(e) => { e.stopPropagation(); setDeleteDialog({ open: true, event }) }} color="error">
                            <DeleteIcon />
                          </IconButton>
                        </Tooltip>
                      </TableCell>
                    </TableRow>
                  )
                })
              )}
            </TableBody>
          </Table>
        </TableContainer>

        {/* Pagination */}
        <TablePagination
          rowsPerPageOptions={[5, 10, 25, 50]}
          component="div"
          count={sortedEvents.length}
          rowsPerPage={rowsPerPage}
          page={page}
          onPageChange={(_, newPage) => setPage(newPage)}
          onRowsPerPageChange={(e) => { setRowsPerPage(parseInt(e.target.value, 10)); setPage(0); }}
          labelRowsPerPage="Events per page"
          labelDisplayedRows={(from, to, count) => `${from}–${to} of ${count}`}
        />
      </Paper>

      {/* Delete Dialog */}
      <Dialog open={deleteDialog.open} onClose={() => setDeleteDialog({ open: false, event: null })} maxWidth="sm" fullWidth>
        <DialogTitle>
          {deleteDialog.event ? 'Delete Event' : 'Delete Selected Events'}
        </DialogTitle>
        <DialogContent>
          {deleteDialog.event ? (
            <Typography variant="body1">
              Are you sure you want to delete <strong>"{deleteDialog.event.title}"</strong>? This action cannot be undone and will also remove all registrations for this event.
            </Typography>
          ) : (
            <Typography variant="body1">
              Are you sure you want to delete <strong>{selectedEvents.length} events</strong>? This action cannot be undone and will also remove all associated registrations.
            </Typography>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDeleteDialog({ open: false, event: null })} variant="outlined">
            Cancel
          </Button>
          <Button
            onClick={deleteDialog.event ? () => handleDelete(deleteDialog.event.id) : handleBulkDelete}
            variant="contained"
            color="error"
            disabled={deleting}
            startIcon={deleting ? <CircularProgress size={18} color="inherit" /> : <DeleteIcon />}
          >
            {deleting ? 'Deleting...' : 'Delete'}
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

function StatCard({ label, value, icon, color, trend, trendLabel }) {
  const isPositive = trend.startsWith('+')
  return (
    <Card sx={{ height: '100%', borderRadius: 2, border: '1px solid #e2e8f0' }}>
      <CardContent>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <Box>
            <Typography variant="caption" color="text.secondary" gutterBottom>
              {label}
            </Typography>
            <Typography variant="h4" fontWeight={700} color={color + '.main'}>
              {value}
            </Typography>
            {trend && (
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.5, mt: 1 }}>
                <Typography
                  variant="caption"
                  fontWeight={600}
                  color={isPositive ? 'success.main' : 'error.main'}
                >
                  {isPositive ? <ArrowUpward fontSize="small" /> : <ArrowDownward fontSize="small" />}
                  {trend}
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  {trendLabel}
                </Typography>
              </Box>
            )}
          </Box>
          <Box sx={{ p: 1, borderRadius: 2, bgcolor: color + '.light', color: color + '.main' }}>
            {icon}
          </Box>
        </Box>
      </CardContent>
    </Card>
  )
}

// Need imports
import { Checkbox } from '@mui/material'
import { ArrowUpward as ArrowUpwardIcon, ArrowDownward as ArrowDownwardIcon, Star as StarIcon, Snackbar } from '@mui/icons-material'

export default AdminDashboard