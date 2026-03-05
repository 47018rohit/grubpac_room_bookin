# Room Booking Dashboard

A modern, responsive room booking application built with React.js featuring user authentication, room browsing, availability checking, and booking management.

## Features

- **Mock Authentication**: Simple login system with form validation
- **Room Browsing**: View available rooms with details and pricing
- **Date Selection**: Choose check-in and check-out dates
- **Availability Checking**: Real-time validation of room availability
- **Booking Management**: Confirm bookings and view booking history
- **Responsive Design**: Works seamlessly on desktop and mobile devices
- **Persistent Storage**: Bookings saved in localStorage

## Tech Stack

- React 18.2
- React Router 6.20
- Vite (Build tool)
- Zustand (State management)
- shadcn/ui (UI components)
- Tailwind CSS (Styling)
- Radix UI (Accessible primitives)
- Lucide React (Icons)

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser and navigate to `http://localhost:3000`

### Build for Production

```bash
npm run build
```

## Usage

### Login
- Use any email address and password (minimum 6 characters)
- Example: `user@example.com` / `password123`

### Booking a Room
1. Browse available rooms on the dashboard
2. Click "Book Now" on your preferred room
3. Select check-in and check-out dates
4. Confirm your booking
5. View your bookings in "My Bookings" page

## Project Structure

```
src/
├── components/       # Reusable UI components
│   ├── ui/          # shadcn/ui components
│   │   ├── button.jsx
│   │   ├── card.jsx
│   │   ├── dialog.jsx
│   │   ├── input.jsx
│   │   ├── label.jsx
│   │   └── badge.jsx
│   ├── Navbar.jsx
│   ├── RoomCard.jsx
│   ├── BookingModal.jsx
│   └── ProtectedRoute.jsx
├── store/           # Zustand state management
│   ├── authStore.js
│   └── bookingStore.js
├── pages/           # Page components
│   ├── Login.jsx
│   ├── Dashboard.jsx
│   └── MyBookings.jsx
├── services/        # API services
│   └── roomService.js
├── lib/             # Utilities
│   └── utils.js
├── App.jsx          # Main app component
└── main.jsx         # Entry point
```

## Key Features Explained

### State Management
- Uses Zustand for global state management
- authStore manages user authentication with persistence
- bookingStore handles bookings and availability with persistence
- Automatic localStorage synchronization
- Minimal re-renders with selective subscriptions

### Availability Logic
- Checks for date overlaps in existing bookings
- Prevents double-booking of rooms
- Validates date ranges

### Form Validation
- Email format validation
- Password length requirements
- Date validation (no past dates)
- Real-time error feedback

### Performance
- Memoized sorted lists
- Proper React keys
- Minimal re-renders with Zustand
- localStorage persistence

## Architecture Notes

See `architecture-notes.txt` for detailed information about:
- Design decisions
- Error handling strategies
- Scaling considerations
- Performance optimizations

## Future Enhancements

- Backend API integration
- Real authentication (JWT)
- Payment processing
- Email notifications
- Booking cancellation
- Room reviews and ratings
- Advanced filtering
- Calendar view

## License

MIT
