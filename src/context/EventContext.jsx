import React, { createContext, useContext, useState, useEffect, useCallback, useMemo } from 'react'

const EventContext = createContext(null)

const EVENTS_STORAGE_KEY = 'campus_events'
const REGISTRATIONS_STORAGE_KEY = 'campus_registrations'

// Initial demo events
const INITIAL_EVENTS = [
  {
    id: 'evt-001',
    title: 'Welcome Week Festival',
    description: 'Join us for a week of fun activities, free food, live music, and opportunities to meet fellow students! This annual festival kicks off the academic year with club fairs, campus tours, and welcome ceremonies.',
    category: 'Social',
    date: '2025-01-15',
    time: '14:00',
    endTime: '20:00',
    location: 'Main Quad',
    capacity: 500,
    registeredCount: 234,
    image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&q=80',
    organizer: 'Student Life Office',
    tags: ['Free Food', 'Live Music', 'Clubs', 'Freshmen'],
    isFeatured: true,
    createdAt: '2024-12-01T10:00:00Z',
    updatedAt: '2024-12-01T10:00:00Z'
  },
  {
    id: 'evt-002',
    title: 'Tech Career Fair 2025',
    description: 'Connect with top tech companies hiring for internships and full-time positions. Bring your resume and prepare for on-the-spot interviews. Companies include Google, Microsoft, Amazon, and local startups.',
    category: 'Career',
    date: '2025-01-22',
    time: '10:00',
    endTime: '16:00',
    location: 'Engineering Building, Hall A',
    capacity: 300,
    registeredCount: 187,
    image: 'https://images.unsplash.com/photo-1505373877841-8d25f7d46600?w=800&q=80',
    organizer: 'Career Services',
    tags: ['Internships', 'Jobs', 'Networking', 'Tech'],
    isFeatured: true,
    createdAt: '2024-12-05T10:00:00Z',
    updatedAt: '2024-12-05T10:00:00Z'
  },
  {
    id: 'evt-003',
    title: 'Mental Health Awareness Workshop',
    description: 'Interactive workshop on stress management, mindfulness techniques, and building resilience during exam season. Led by licensed counselors from the Wellness Center.',
    category: 'Wellness',
    date: '2025-01-28',
    time: '15:00',
    endTime: '17:00',
    location: 'Student Center, Room 204',
    capacity: 50,
    registeredCount: 32,
    image: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=800&q=80',
    organizer: 'Wellness Center',
    tags: ['Mental Health', 'Workshop', 'Free', 'Certification'],
    isFeatured: false,
    createdAt: '2024-12-10T10:00:00Z',
    updatedAt: '2024-12-10T10:00:00Z'
  },
  {
    id: 'evt-004',
    title: 'Annual Hackathon - CodeCamp 2025',
    description: '48-hour coding competition with prizes worth $10,000! Form teams of up to 4, build innovative projects, and present to industry judges. All skill levels welcome. Meals and swag provided.',
    category: 'Technology',
    date: '2025-02-15',
    time: '09:00',
    endTime: '2025-02-16T21:00',
    location: 'Innovation Hub',
    capacity: 200,
    registeredCount: 156,
    image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=800&q=80',
    organizer: 'CS Department',
    tags: ['Coding', 'Prizes', 'Team', 'Innovation'],
    isFeatured: true,
    createdAt: '2024-12-15T10:00:00Z',
    updatedAt: '2024-12-15T10:00:00Z'
  },
  {
    id: 'evt-005',
    title: 'Cultural Heritage Festival',
    description: 'Celebrate the diverse cultures represented on campus! Enjoy international food stalls, cultural performances, traditional dances, and art exhibitions from student organizations worldwide.',
    category: 'Cultural',
    date: '2025-02-28',
    time: '12:00',
    endTime: '20:00',
    location: 'Campus Plaza',
    capacity: 400,
    registeredCount: 298,
    image: 'https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?w=800&q=80',
    organizer: 'International Student Association',
    tags: ['Food', 'Performance', 'Culture', 'International'],
    isFeatured: true,
    createdAt: '2024-12-20T10:00:00Z',
    updatedAt: '2024-12-20T10:00:00Z'
  },
  {
    id: 'evt-006',
    title: 'Graduate School Info Session',
    description: 'Learn about graduate programs, application processes, funding opportunities, and research options. Representatives from top universities will be available for Q&A.',
    category: 'Academic',
    date: '2025-03-05',
    time: '16:00',
    endTime: '18:00',
    location: 'Library Auditorium',
    capacity: 100,
    registeredCount: 45,
    image: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=800&q=80',
    organizer: 'Graduate Admissions',
    tags: ['Graduate School', 'Research', 'Funding', 'Applications'],
    isFeatured: false,
    createdAt: '2025-01-05T10:00:00Z',
    updatedAt: '2025-01-05T10:00:00Z'
  },
  {
    id: 'evt-007',
    title: 'Sustainability Hackathon: Green Campus',
    description: 'Develop innovative solutions for campus sustainability challenges. Work with mentors from environmental science and engineering. Winning team gets funding to implement their project.',
    category: 'Technology',
    date: '2025-03-12',
    time: '09:00',
    endTime: '2025-03-13T18:00',
    location: 'Sustainability Center',
    capacity: 80,
    registeredCount: 34,
    image: 'https://images.unsplash.com/photo-1472214103451-9374bd1c798e?w=800&q=80',
    organizer: 'Environmental Club',
    tags: ['Sustainability', 'Green', 'Innovation', 'Funding'],
    isFeatured: false,
    createdAt: '2025-01-10T10:00:00Z',
    updatedAt: '2025-01-10T10:00:00Z'
  },
  {
    id: 'evt-008',
    title: 'Spring Concert Series: Indie Night',
    description: 'Enjoy live performances from rising indie artists and student bands. Food trucks, games, and a relaxed atmosphere. Bring blankets and lawn chairs!',
    category: 'Entertainment',
    date: '2025-03-20',
    time: '18:00',
    endTime: '22:00',
    location: 'Amphitheater',
    capacity: 600,
    registeredCount: 412,
    image: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=800&q=80',
    organizer: 'Campus Activities Board',
    tags: ['Music', 'Concert', 'Outdoor', 'Food Trucks'],
    isFeatured: true,
    createdAt: '2025-01-15T10:00:00Z',
    updatedAt: '2025-01-15T10:00:00Z'
  }
]

export function EventContextProvider({ children }) {
  const [events, setEvents] = useState([])
  const [registrations, setRegistrations] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [selectedTag, setSelectedTag] = useState('all')

  // Initialize from localStorage
  useEffect(() => {
    try {
      const storedEvents = localStorage.getItem(EVENTS_STORAGE_KEY)
      const storedRegistrations = localStorage.getItem(REGISTRATIONS_STORAGE_KEY)

      if (storedEvents) {
        setEvents(JSON.parse(storedEvents))
      } else {
        setEvents(INITIAL_EVENTS)
        localStorage.setItem(EVENTS_STORAGE_KEY, JSON.stringify(INITIAL_EVENTS))
      }

      if (storedRegistrations) {
        setRegistrations(JSON.parse(storedRegistrations))
      }
    } catch (error) {
      console.error('Failed to load data:', error)
      setEvents(INITIAL_EVENTS)
      setRegistrations([])
    } finally {
      setLoading(false)
    }
  }, [])

  // Persist events to localStorage
  useEffect(() => {
    if (!loading) {
      localStorage.setItem(EVENTS_STORAGE_KEY, JSON.stringify(events))
    }
  }, [events, loading])

  // Persist registrations to localStorage
  useEffect(() => {
    if (!loading) {
      localStorage.setItem(REGISTRATIONS_STORAGE_KEY, JSON.stringify(registrations))
    }
  }, [registrations, loading])

  // Event operations
  const createEvent = useCallback((eventData) => {
    const newEvent = {
      ...eventData,
      id: `evt-${Date.now()}`,
      registeredCount: 0,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    }
    setEvents(prev => [newEvent, ...prev])
    return newEvent
  }, [])

  const updateEvent = useCallback((id, eventData) => {
    setEvents(prev => prev.map(event =>
      event.id === id
        ? { ...event, ...eventData, updatedAt: new Date().toISOString() }
        : event
    ))
  }, [])

  const deleteEvent = useCallback((id) => {
    setEvents(prev => prev.filter(event => event.id !== id))
    // Also remove related registrations
    setRegistrations(prev => prev.filter(reg => reg.eventId !== id))
  }, [])

  const getEventById = useCallback((id) => {
    return events.find(event => event.id === id)
  }, [events])

  // Registration operations
  const registerForEvent = useCallback((eventId, userId, userName, userEmail) => {
    // Check if already registered
    const existing = registrations.find(r => r.eventId === eventId && r.userId === userId)
    if (existing) {
      return { success: false, error: 'Already registered for this event' }
    }

    // Check capacity
    const event = events.find(e => e.id === eventId)
    if (event && event.registeredCount >= event.capacity) {
      return { success: false, error: 'Event is at full capacity' }
    }

    const newRegistration = {
      id: `reg-${Date.now()}`,
      eventId,
      userId,
      userName,
      userEmail,
      registeredAt: new Date().toISOString(),
      status: 'confirmed'
    }

    setRegistrations(prev => [...prev, newRegistration])
    setEvents(prev => prev.map(e =>
      e.id === eventId ? { ...e, registeredCount: e.registeredCount + 1 } : e
    ))

    return { success: true, registration: newRegistration }
  }, [registrations, events])

  const cancelRegistration = useCallback((registrationId) => {
    const registration = registrations.find(r => r.id === registrationId)
    if (!registration) return { success: false, error: 'Registration not found' }

    setRegistrations(prev => prev.filter(r => r.id !== registrationId))
    setEvents(prev => prev.map(e =>
      e.id === registration.eventId ? { ...e, registeredCount: Math.max(0, e.registeredCount - 1) } : e
    ))

    return { success: true }
  }, [registrations])

  const getUserRegistrations = useCallback((userId) => {
    return registrations.filter(r => r.userId === userId)
  }, [registrations])

  const isUserRegistered = useCallback((eventId, userId) => {
    return registrations.some(r => r.eventId === eventId && r.userId === userId)
  }, [registrations])

  // Get unique categories and tags for filtering
  const categories = useMemo(() => {
    const cats = [...new Set(events.map(e => e.category))]
    return ['all', ...cats.sort()]
  }, [events])

  const tags = useMemo(() => {
    const allTags = events.flatMap(e => e.tags || [])
    return ['all', ...[...new Set(allTags)].sort()]
  }, [events])

  // Filtered events
  const filteredEvents = useMemo(() => {
    return events.filter(event => {
      const matchesSearch = searchQuery === '' ||
        event.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        event.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        event.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
        event.organizer.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (event.tags || []).some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()))

      const matchesCategory = selectedCategory === 'all' || event.category === selectedCategory
      const matchesTag = selectedTag === 'all' || (event.tags || []).includes(selectedTag)

      return matchesSearch && matchesCategory && matchesTag
    })
  }, [events, searchQuery, selectedCategory, selectedTag])

  // Upcoming events (future dates)
  const upcomingEvents = useMemo(() => {
    const now = new Date()
    return events
      .filter(e => new Date(e.date) >= now)
      .sort((a, b) => new Date(a.date) - new Date(b.date))
  }, [events])

  // Featured events
  const featuredEvents = useMemo(() => {
    return events.filter(e => e.isFeatured).slice(0, 4)
  }, [events])

  // Statistics for admin dashboard
  const stats = useMemo(() => {
    const totalEvents = events.length
    const upcomingEventsCount = events.filter(e => new Date(e.date) >= new Date()).length
    const totalRegistrations = registrations.length
    const totalCapacity = events.reduce((sum, e) => sum + e.capacity, 0)
    const totalRegistered = events.reduce((sum, e) => sum + e.registeredCount, 0)
    const avgFillRate = totalCapacity > 0 ? ((totalRegistered / totalCapacity) * 100).toFixed(1) : 0

    return {
      totalEvents,
      upcomingEventsCount,
      totalRegistrations,
      totalCapacity,
      totalRegistered,
      avgFillRate
    }
  }, [events, registrations])

  const value = {
    // State
    events,
    registrations,
    loading,
    searchQuery,
    selectedCategory,
    selectedTag,
    filteredEvents,
    upcomingEvents,
    featuredEvents,
    categories,
    tags,
    stats,

    // Event actions
    createEvent,
    updateEvent,
    deleteEvent,
    getEventById,

    // Registration actions
    registerForEvent,
    cancelRegistration,
    getUserRegistrations,
    isUserRegistered,

    // Filter actions
    setSearchQuery,
    setSelectedCategory,
    setSelectedTag
  }

  return (
    <EventContext.Provider value={value}>
      {children}
    </EventContext.Provider>
  )
}

export function useEvents() {
  const context = useContext(EventContext)
  if (!context) {
    throw new Error('useEvents must be used within EventContextProvider')
  }
  return context
}