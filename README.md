# Campus Event Management System

A complete React.js web application for campus event management built as a capstone project.

## Features

### Student Features
- **Home Page** - Featured events, upcoming events, category browsing
- **All Events** - Search, filter by category/tags, sort, paginated listings
- **Event Details** - Full event info, registration, sharing
- **Student Registration** - Multi-step registration form with validation
- **Student Dashboard** - Personal stats, upcoming/past events overview
- **My Registrations** - Manage registrations, cancel, leave feedback

### Admin Features
- **Admin Dashboard** - Statistics overview, events table with sorting/pagination
- **Add/Edit Events** - Multi-step form with image upload, tags, settings
- **Delete Events** - Single and bulk delete with confirmation

### Technical Features
- React 18 with Hooks (useState, useEffect, useContext, useCallback, useMemo)
- React Router v6 for navigation
- Lazy Loading with React.lazy() and Suspense
- Material UI (MUI) v5 for responsive UI
- LocalStorage for data persistence
- Context API for state management
- Responsive design (mobile-first)
- ESLint + Prettier configuration

## Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

```bash
# Navigate to project directory
cd campus-event-system

# Install dependencies
npm install

# Start development server
npm run dev
```

The app will be available at `http://localhost:3000`

### Demo Accounts

| Role | Email | Password |
|------|-------|----------|
| Student | student@campus.edu | demo123 |
| Admin | admin@campus.edu | demo123 |

## Project Structure

```
src/
├── components/
│   ├── Layout.jsx          # Main layout with navigation
│   └── LoadingSpinner.jsx  # Loading component
├── context/
│   ├── AuthContext.jsx     # Authentication state
│   └── EventContext.jsx    # Events & registrations state
├── pages/
│   ├── Home.jsx            # Landing page
│   ├── AllEvents.jsx       # Events listing with filters
│   ├── EventDetails.jsx    # Event detail & registration
│   ├── StudentDashboard.jsx # Student overview
│   ├── MyRegistrations.jsx # Registration management
│   ├── StudentRegistration.jsx # Multi-step registration
│   ├── AdminDashboard.jsx  # Admin events management
│   ├── AddEditEvent.jsx    # Create/edit events
│   └── NotFound.jsx        # 404 page
├── App.jsx                 # Main app with routes
├── main.jsx                # Entry point
└── index.css               # Global styles
```

## Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build |
| `npm run lint` | Run ESLint |

## Technical Requirements Met

✅ React.js with Material UI  
✅ React Components & Hooks  
✅ React Router for navigation  
✅ Lazy Loading with React.lazy() & Suspense  
✅ LocalStorage for data persistence  
✅ Search & filtering functionality  
✅ Responsive UI for desktop & mobile  

## Data Model

### Event
```javascript
{
  id: string,
  title: string,
  description: string,
  category: string,
  date: string (YYYY-MM-DD),
  time: string (HH:MM),
  endTime: string,
  location: string,
  capacity: number,
  registeredCount: number,
  image: string (URL),
  organizer: string,
  tags: string[],
  isFeatured: boolean,
  createdAt: ISO string,
  updatedAt: ISO string
}
```

### Registration
```javascript
{
  id: string,
  eventId: string,
  userId: string,
  userName: string,
  userEmail: string,
  registeredAt: ISO string,
  status: 'confirmed' | 'cancelled',
  feedbackGiven: boolean
}
```

## License

MIT License - Capstone Project