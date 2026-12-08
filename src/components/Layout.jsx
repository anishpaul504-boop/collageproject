import React, { useState } from 'react'
import { Outlet, Link, useLocation, NavLink } from 'react-router-dom'
import {
  AppBar, Toolbar, Typography, Button, IconButton,
  Menu, MenuItem, Avatar, Box, Drawer, List, ListItem,
  ListItemIcon, ListItemText, Divider, useMediaQuery, useTheme,
  Tooltip, Badge, Chip
} from '@mui/material'
import {
  Menu as MenuIcon, Home as HomeIcon, Event as EventIcon,
  Dashboard as DashboardIcon, Person as PersonIcon,
  AdminPanelSettings as AdminIcon, Logout as LogoutIcon,
  Login as LoginIcon, PersonAdd as RegisterIcon,
  Search as SearchIcon, Close as CloseIcon,
  CalendarMonth as CalendarIcon
} from '@mui/icons-material'
import { useAuth } from '../context/AuthContext'
import { useEvents } from '../context/EventContext'

function Layout() {
  const theme = useTheme()
  const isMobile = useMediaQuery(theme.breakpoints.down('md'))
  const location = useLocation()
  const [mobileOpen, setMobileOpen] = useState(false)
  const [anchorEl, setAnchorEl] = useState(null)
  const [searchQuery, setSearchQuery] = useState('')

  const { user, logout, isAuthenticated, isAdmin, isStudent, loading: authLoading } = useAuth()
  const { setSearchQuery: setGlobalSearch, categories } = useEvents()

  const handleDrawerToggle = () => setMobileOpen(!mobileOpen)
  const handleProfileMenuOpen = (event) => setAnchorEl(event.currentTarget)
  const handleProfileMenuClose = () => setAnchorEl(null)
  const handleLogout = () => { logout(); handleProfileMenuClose() }

  const handleSearch = (e) => {
    const value = e.target.value
    setSearchQuery(value)
    setGlobalSearch(value)
  }

  const handleSearchSubmit = (e) => {
    e.preventDefault()
    // Navigate to events page with search
    if (location.pathname !== '/events') {
      window.location.href = `/events?search=${encodeURIComponent(searchQuery)}`
    }
  }

  const drawer = (
    <Box onClick={handleDrawerToggle} sx={{ textAlign: 'center', py: 3, px: 2, borderBottom: 1, borderColor: 'divider' }}>
      <Typography variant="h6" fontWeight={700} color="primary.main" sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 1 }}>
        <CalendarIcon sx={{ fontSize: 28 }} />
        CampusEvents
      </Typography>
      <Typography variant="caption" color="text.secondary" sx={{ mt: 0.5 }}>
        Event Management System
      </Typography>
    </Box>
  )

  const mobileMenuItems = [
    { path: '/', label: 'Home', icon: <HomeIcon /> },
    { path: '/events', label: 'All Events', icon: <EventIcon /> },
  ]

  const studentMenuItems = [
    { path: '/dashboard', label: 'Dashboard', icon: <DashboardIcon /> },
    { path: '/my-registrations', label: 'My Registrations', icon: <EventIcon /> },
  ]

  const adminMenuItems = [
    { path: '/admin', label: 'Admin Dashboard', icon: <AdminIcon /> },
  ]

  const renderNavLink = (item, isActive) => (
    <ListItem
      button
      key={item.path}
      component={Link}
      to={item.path}
      selected={isActive}
      sx={{
        borderRadius: 2,
        mx: 1,
        my: 0.5,
        bgcolor: isActive ? 'primary.main' : 'transparent',
        color: isActive ? 'white' : 'text.primary',
        '&:hover': { bgcolor: isActive ? 'primary.dark' : 'action.hover' },
        '& .MuiListItemIcon-root': { color: isActive ? 'white' : 'inherit' }
      }}
    >
      <ListItemIcon sx={{ minWidth: 40 }}>{item.icon}</ListItemIcon>
      <ListItemText primary={item.label} />
    </ListItem>
  )

  if (authLoading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh' }}>
        <div style={{ width: 40, height: 40, border: '3px solid #2563eb', borderTopColor: 'transparent', borderRadius: '50%', animation: 'spin 1s linear infinite' }} />
      </Box>
    )
  }

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      {/* Mobile Drawer */}
      <Drawer
        variant="temporary"
        open={mobileOpen}
        onClose={handleDrawerToggle}
        ModalProps={{ keepMounted: true }}
        sx={{ '& .MuiDrawer-paper': { width: 280, boxSizing: 'border-box' } }}
      >
        {drawer}
        <List>
          {mobileMenuItems.map(item => renderNavLink(item, location.pathname === item.path))}
          {isStudent && studentMenuItems.map(item => renderNavLink(item, location.pathname === item.path))}
          {isAdmin && adminMenuItems.map(item => renderNavLink(item, location.pathname === item.path))}
          <Divider sx={{ my: 1 }} />
          {isAuthenticated ? (
            <Box sx={{ px: 2, pb: 2 }}>
              <ListItem button onClick={handleLogout}>
                <ListItemIcon sx={{ minWidth: 40, color: 'error.main' }}><LogoutIcon /></ListItemIcon>
                <ListItemText primary="Logout" primaryTypographyProps={{ color: 'error.main' }} />
              </ListItem>
            </Box>
          ) : (
            <Box sx={{ px: 2, pb: 2 }}>
              <Button component={Link} to="/login" variant="contained" fullWidth sx={{ mb: 1 }}>
                <LoginIcon sx={{ mr: 1 }} /> Login
              </Button>
              <Button component={Link} to="/register" variant="outlined" fullWidth>
                <RegisterIcon sx={{ mr: 1 }} /> Register
              </Button>
            </Box>
          )}
        </List>
      </Drawer>

      {/* App Bar */}
      <AppBar position="sticky" elevation={1} sx={{ zIndex: 1200 }}>
        <Toolbar>
          {/* Logo */}
          <Box sx={{ display: 'flex', alignItems: 'center', mr: 2, textDecoration: 'none', color: 'inherit' }}>
            <Link to="/" style={{ textDecoration: 'none', color: 'inherit', display: 'flex', alignItems: 'center' }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <CalendarIcon sx={{ fontSize: 32, color: 'primary.main' }} />
                <Typography variant="h6" fontWeight={700} color="primary.main" sx={{ display: { xs: 'none', sm: 'block' } }}>
                  CampusEvents
                </Typography>
              </Box>
            </Link>
          </Box>

          {/* Desktop Navigation */}
          <Box sx={{ display: { xs: 'none', md: 'flex' }, alignItems: 'center', gap: 1, flexGrow: 1 }}>
            <NavLink
              to="/"
              style={({ isActive }) => ({
                textDecoration: 'none',
                color: isActive ? 'primary.main' : 'text.primary',
                fontWeight: isActive ? 600 : 500,
                padding: '8px 16px',
                borderRadius: 8,
                transition: 'all 0.2s',
                backgroundColor: isActive ? 'primary.light' : 'transparent',
                opacity: isActive ? 1 : 0.8
              })}
            >
              <HomeIcon sx={{ mr: 0.5, verticalAlign: 'middle', fontSize: 20 }} /> Home
            </NavLink>
            <NavLink
              to="/events"
              style={({ isActive }) => ({
                textDecoration: 'none',
                color: isActive ? 'primary.main' : 'text.primary',
                fontWeight: isActive ? 600 : 500,
                padding: '8px 16px',
                borderRadius: 8,
                transition: 'all 0.2s',
                backgroundColor: isActive ? 'primary.light' : 'transparent',
                opacity: isActive ? 1 : 0.8
              })}
            >
              <EventIcon sx={{ mr: 0.5, verticalAlign: 'middle', fontSize: 20 }} /> Events
            </NavLink>

            {isStudent && (
              <>
                <NavLink
                  to="/dashboard"
                  style={({ isActive }) => ({
                    textDecoration: 'none',
                    color: isActive ? 'primary.main' : 'text.primary',
                    fontWeight: isActive ? 600 : 500,
                    padding: '8px 16px',
                    borderRadius: 8,
                    transition: 'all 0.2s',
                    backgroundColor: isActive ? 'primary.light' : 'transparent',
                    opacity: isActive ? 1 : 0.8
                  })}
                >
                  <DashboardIcon sx={{ mr: 0.5, verticalAlign: 'middle', fontSize: 20 }} /> Dashboard
                </NavLink>
                <NavLink
                  to="/my-registrations"
                  style={({ isActive }) => ({
                    textDecoration: 'none',
                    color: isActive ? 'primary.main' : 'text.primary',
                    fontWeight: isActive ? 600 : 500,
                    padding: '8px 16px',
                    borderRadius: 8,
                    transition: 'all 0.2s',
                    backgroundColor: isActive ? 'primary.light' : 'transparent',
                    opacity: isActive ? 1 : 0.8
                  })}
                >
                  <EventIcon sx={{ mr: 0.5, verticalAlign: 'middle', fontSize: 20 }} /> My Registrations
                </NavLink>
              </>
            )}

            {isAdmin && (
              <NavLink
                to="/admin"
                style={({ isActive }) => ({
                  textDecoration: 'none',
                  color: isActive ? 'primary.main' : 'text.primary',
                  fontWeight: isActive ? 600 : 500,
                  padding: '8px 16px',
                  borderRadius: 8,
                  transition: 'all 0.2s',
                  backgroundColor: isActive ? 'primary.light' : 'transparent',
                  opacity: isActive ? 1 : 0.8
                })}
              >
                <AdminIcon sx={{ mr: 0.5, verticalAlign: 'middle', fontSize: 20 }} /> Admin
              </NavLink>
            )}
          </Box>

          {/* Search Bar (Desktop) */}
          <Box sx={{ display: { xs: 'none', md: 'flex' }, mr: 2, maxWidth: 320 }}>
            <form onSubmit={handleSearchSubmit} sx={{ position: 'relative', width: '100%' }}>
              <SearchIcon sx={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'text.secondary' }} />
              <input
                type="search"
                placeholder="Search events..."
                value={searchQuery}
                onChange={handleSearch}
                aria-label="Search events"
                style={{
                  width: '100%',
                  padding: '8px 16px 8px 44px',
                  borderRadius: 24,
                  border: '1px solid #e2e8f0',
                  backgroundColor: '#f8fafc',
                  fontSize: '0.875rem',
                  outline: 'none',
                  transition: 'all 0.2s',
                  boxShadow: 'none'
                }}
                onFocus={(e) => e.target.style.boxShadow = '0 0 0 2px #2563eb40'}
                onBlur={(e) => e.target.style.boxShadow = 'none'}
              />
            </form>
          </Box>

          {/* Actions */}
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            {isAuthenticated ? (
              <Tooltip title={isAdmin ? 'Admin Panel' : 'Student Dashboard'}>
                <Button
                  component={Link}
                  to={isAdmin ? '/admin' : '/dashboard'}
                  variant="contained"
                  size="small"
                  startIcon={isAdmin ? <AdminIcon fontSize="small" /> : <DashboardIcon fontSize="small" />}
                  sx={{ display: { xs: 'none', sm: 'inline-flex' } }}
                >
                  {isAdmin ? 'Admin' : 'Dashboard'}
                </Button>
              </Tooltip>
            ) : (
              <>
                <Button component={Link} to="/login" variant="text" size="small" sx={{ display: { xs: 'none', sm: 'inline-flex' } }}>
                  Login
                </Button>
                <Button component={Link} to="/register" variant="contained" size="small" startIcon={<RegisterIcon fontSize="small" />}>
                  Register
                </Button>
              </>
            )}

            {/* User Menu */}
            {isAuthenticated && (
              <Box sx={{ display: 'flex', alignItems: 'center' }}>
                <IconButton onClick={handleProfileMenuOpen} size="small" aria-label="User menu">
                  <Avatar
                    sx={{ width: 36, height: 36, bgcolor: 'primary.main', fontWeight: 600 }}
                    src={user?.avatar}
                  >
                    {user?.name?.charAt(0).toUpperCase()}
                  </Avatar>
                </IconButton>
                <Menu
                  anchorEl={anchorEl}
                  open={Boolean(anchorEl)}
                  onClose={handleProfileMenuClose}
                  transformOrigin={{ horizontal: 'right', vertical: 'top' }}
                  anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
                  sx={{ mt: 1 }}
                >
                  <Box sx={{ px: 2, py: 1, borderBottom: 1, borderColor: 'divider' }}>
                    <Typography variant="subtitle1" fontWeight={600}>{user?.name}</Typography>
                    <Typography variant="caption" color="text.secondary">{user?.email}</Typography>
                    <Chip label={user?.role === 'admin' ? 'Administrator' : 'Student'} size="small" color={user?.role === 'admin' ? 'secondary' : 'primary'} variant="outlined" sx={{ mt: 0.5 }} />
                  </Box>
                  <Divider />
                  <MenuItem onClick={handleLogout}>
                    <ListItemIcon sx={{ color: 'error.main' }}><LogoutIcon fontSize="small" /></ListItemIcon>
                    Logout
                  </MenuItem>
                </Menu>
              </Box>
            )}

            {/* Mobile Menu Button */}
            <IconButton
              color="inherit"
              edge="end"
              onClick={handleDrawerToggle}
              sx={{ display: { xs: 'flex', md: 'none' }, mr: -1 }}
              aria-label="Open navigation menu"
            >
              <MenuIcon />
            </IconButton>
          </Box>
        </Toolbar>
      </AppBar>

      {/* Mobile Search Bar */}
      <Box sx={{ display: { xs: 'block', md: 'none' }, px: 2, pb: 1 }}>
        <form onSubmit={handleSearchSubmit} sx={{ position: 'relative' }}>
          <SearchIcon sx={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', color: 'text.secondary' }} />
          <input
            type="search"
            placeholder="Search events..."
            value={searchQuery}
            onChange={handleSearch}
            aria-label="Search events"
            style={{
              width: '100%',
              padding: '10px 16px 10px 44px',
              borderRadius: 24,
              border: '1px solid #e2e8f0',
              backgroundColor: '#f8fafc',
              fontSize: '0.9375rem',
              outline: 'none',
              transition: 'all 0.2s'
            }}
            onFocus={(e) => e.target.style.boxShadow = '0 0 0 2px #2563eb40'}
            onBlur={(e) => e.target.style.boxShadow = 'none'}
          />
        </form>
      </Box>

      {/* Main Content */}
      <main sx={{ flexGrow: 1, py: 3, px: { xs: 2, sm: 3, md: 4 } }}>
        <Box sx={{ maxWidth: 1400, mx: 'auto', width: '100%' }}>
          <Outlet />
        </Box>
      </main>

      {/* Footer */}
      <footer sx={{ py: 3, px: 2, borderTop: 1, borderColor: 'divider', mt: 'auto' }}>
        <Box sx={{ maxWidth: 1400, mx: 'auto', display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 2 }}>
          <Typography variant="body2" color="text.secondary">
            © 2025 Campus Event Management System. Built for Capstone Project.
          </Typography>
          <Box sx={{ display: 'flex', gap: 2 }}>
            <Typography variant="caption" color="text.secondary">v1.0.0</Typography>
            <Typography variant="caption" color="text.secondary">React 18 + MUI 5</Typography>
          </Box>
        </Box>
      </footer>
    </Box>
  )
}

export default Layout