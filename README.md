# Smart Waste Management System

A modern, responsive React-based frontend application for managing smart waste collection systems with role-based dashboards for Admin, Driver, and Citizen users.

## Features

### Authentication
- Role-based login (Admin/Driver/Citizen)
- Protected routes
- localStorage-based session management

### Admin Dashboard
- Real-time statistics (Total Bins, Filled Bins, Active Trucks, Daily Collection)
- Monthly waste collection analytics with charts
- Recent complaints overview
- Critical bin alerts (>90% capacity)
- Smart bin monitoring with status indicators
- Truck fleet management
- Complaint management system
- Comprehensive reports and analytics
- Alert notifications

### Driver Dashboard
- Assigned bins list
- Route information
- Truck status management
- Collection status updates
- Map placeholder for route visualization

### Citizen Dashboard
- Complaint submission form with image upload
- Complaint tracking system
- Status monitoring (Pending/In Progress/Resolved)
- Personal complaint history

## Tech Stack

- **React 18** - UI Framework
- **Vite** - Build tool
- **React Router DOM** - Routing
- **Tailwind CSS** - Styling
- **Recharts** - Data visualization
- **React Icons** - Icon library
- **Axios** - HTTP client (ready for backend integration)

## Installation

1. Install dependencies:
```bash
npm install
```

2. Start development server:
```bash
npm run dev
```

3. Build for production:
```bash
npm run build
```

## Project Structure

```
src/
├── components/          # Reusable components
│   ├── Sidebar.jsx
│   ├── Navbar.jsx
│   └── DashboardCard.jsx
├── pages/              # Page components
│   ├── Login.jsx
│   ├── admin/          # Admin pages
│   ├── driver/         # Driver pages
│   └── citizen/        # Citizen pages
├── data/               # Mock data
│   ├── binsData.js
│   ├── trucksData.js
│   ├── complaintsData.js
│   └── analyticsData.js
├── routes/             # Route configuration
│   └── ProtectedRoute.jsx
├── App.jsx             # Main app component
├── main.jsx            # Entry point
└── index.css           # Global styles
```

## Default Login

Use any email/password combination and select your role:
- **Admin** - Full system access
- **Driver** - Route and collection management
- **Citizen** - Complaint submission and tracking

## Color Palette

- Primary (Green): #10b981
- Secondary (Blue): #3b82f6
- Warning (Yellow): #f59e0b
- Danger (Red): #ef4444

## Features Highlights

✅ Fully responsive design (mobile + desktop)
✅ Modern smart-city themed UI
✅ Real-time bin monitoring with color-coded status
✅ Interactive charts and analytics
✅ Role-based access control
✅ Clean, modular code structure
✅ Ready for backend integration

## Future Enhancements

- Real-time WebSocket integration
- Google Maps integration
- Push notifications
- Advanced analytics
- Mobile app version
- Backend API integration

## License

MIT
