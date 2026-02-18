# Smart Waste Management System - Setup Guide

## Quick Start

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn package manager

### Installation Steps

1. **Navigate to project directory:**
```bash
cd waste-management-system
```

2. **Install dependencies:**
```bash
npm install
```

3. **Start development server:**
```bash
npm run dev
```

4. **Open browser:**
Navigate to `http://localhost:5173` (or the URL shown in terminal)

## Login Credentials

The application uses demo authentication. Use any email/password with one of these roles:

- **Admin Role**: Full access to all features
  - Dashboard with analytics
  - Bin monitoring
  - Truck management
  - Complaint management
  - Reports & analytics
  - Alerts

- **Driver Role**: Collection management
  - Assigned bins
  - Route information
  - Collection status updates

- **Citizen Role**: Complaint management
  - Submit complaints
  - Track complaint status
  - View complaint history

## Project Features

### 1. Authentication System
- Role-based login
- Protected routes
- Session management via localStorage
- Automatic role-based redirection

### 2. Admin Features
- **Dashboard**: Real-time statistics and charts
- **Smart Bins**: Monitor all bins with color-coded status
  - Green (<50%): Good
  - Yellow (50-80%): Moderate
  - Red (>80%): Critical
- **Trucks**: Fleet management and tracking
- **Complaints**: Manage and assign complaints to drivers
- **Reports**: Analytics with charts (Recharts)
- **Alerts**: Critical bin notifications

### 3. Driver Features
- View assigned bins
- Update collection status
- Manage truck status (Active/Idle)
- Route visualization placeholder

### 4. Citizen Features
- Submit complaints with description and image
- Track complaint status
- View complaint history
- Status tracking: Pending → In Progress → Resolved

## Technology Stack

- **Frontend Framework**: React 18
- **Build Tool**: Vite
- **Routing**: React Router DOM v6
- **Styling**: Tailwind CSS
- **Charts**: Recharts
- **Icons**: React Icons
- **HTTP Client**: Axios (ready for backend)

## File Structure

```
waste-management-system/
├── src/
│   ├── components/          # Reusable UI components
│   │   ├── Sidebar.jsx      # Navigation sidebar
│   │   ├── Navbar.jsx       # Top navigation bar
│   │   └── DashboardCard.jsx # Stat card component
│   ├── pages/               # Page components
│   │   ├── Login.jsx        # Login page
│   │   ├── admin/           # Admin pages
│   │   │   ├── AdminDashboard.jsx
│   │   │   ├── SmartBins.jsx
│   │   │   ├── Trucks.jsx
│   │   │   ├── Complaints.jsx
│   │   │   ├── Reports.jsx
│   │   │   └── Alerts.jsx
│   │   ├── driver/          # Driver pages
│   │   │   └── DriverDashboard.jsx
│   │   └── citizen/         # Citizen pages
│   │       └── CitizenDashboard.jsx
│   ├── data/                # Mock data
│   │   ├── binsData.js      # Bin information
│   │   ├── trucksData.js    # Truck data
│   │   ├── complaintsData.js # Complaints
│   │   └── analyticsData.js  # Analytics data
│   ├── routes/              # Route configuration
│   │   └── ProtectedRoute.jsx
│   ├── App.jsx              # Main app with routing
│   ├── main.jsx             # Entry point
│   └── index.css            # Global styles
├── index.html               # HTML template
├── package.json             # Dependencies
├── vite.config.js           # Vite configuration
├── tailwind.config.js       # Tailwind configuration
├── postcss.config.js        # PostCSS configuration
└── README.md                # Documentation
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

## Customization

### Colors
Edit `tailwind.config.js` to customize the color scheme:
```javascript
colors: {
  primary: '#10b981',    // Green
  secondary: '#3b82f6',  // Blue
  danger: '#ef4444',     // Red
  warning: '#f59e0b',    // Yellow
}
```

### Mock Data
Update files in `src/data/` to modify:
- Bin locations and fill levels
- Truck information
- Complaint data
- Analytics data

## Backend Integration

The project is ready for backend integration:

1. Update API endpoints in components
2. Replace mock data with API calls using Axios
3. Implement proper authentication
4. Add WebSocket for real-time updates

Example API integration:
```javascript
import axios from 'axios';

const API_URL = 'http://your-backend-url/api';

export const getBins = async () => {
  const response = await axios.get(`${API_URL}/bins`);
  return response.data;
};
```

## Responsive Design

The application is fully responsive:
- Mobile: Single column layout
- Tablet: 2-column grid
- Desktop: Multi-column layout with sidebar

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Troubleshooting

### Port already in use
If port 5173 is busy, Vite will automatically use the next available port.

### Dependencies installation fails
Try:
```bash
rm -rf node_modules package-lock.json
npm install
```

### Build errors
Ensure Node.js version is 16 or higher:
```bash
node --version
```

## Next Steps

1. Install and run the application
2. Explore all three role dashboards
3. Customize colors and branding
4. Add your backend API
5. Deploy to production

## Support

For issues or questions, refer to:
- React: https://react.dev
- Vite: https://vitejs.dev
- Tailwind CSS: https://tailwindcss.com
- Recharts: https://recharts.org

---

**Happy Coding! 🚀**
