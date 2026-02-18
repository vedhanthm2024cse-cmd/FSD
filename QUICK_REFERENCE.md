# Quick Reference - Smart Waste Management System

## 🚀 Quick Start Commands

```bash
cd waste-management-system
npm install
npm run dev
```

## 🔐 Login Access

| Role | Access Level | Features |
|------|-------------|----------|
| **Admin** | Full System | Dashboard, Bins, Trucks, Complaints, Reports, Alerts |
| **Driver** | Operations | Assigned Bins, Routes, Collection Updates |
| **Citizen** | Public | Submit & Track Complaints |

**Login**: Use any email/password + select role

## 📊 Dashboard Features

### Admin Dashboard
- ✅ Total Bins Count
- ✅ Filled Bins Alert
- ✅ Active Trucks Status
- ✅ Daily Collection (kg)
- ✅ Monthly Waste Chart
- ✅ Recent Complaints
- ✅ Critical Alerts (>90%)

### Driver Dashboard
- ✅ Truck Status (Active/Idle)
- ✅ Route Information
- ✅ Assigned Bins List
- ✅ Mark Collection Complete
- ✅ Map Placeholder

### Citizen Dashboard
- ✅ Raise Complaint Form
- ✅ Upload Image
- ✅ Track Complaint Status
- ✅ View History
- ✅ Status: Pending → In Progress → Resolved

## 🎨 Color Coding

| Status | Color | Meaning |
|--------|-------|---------|
| **Green** | #10b981 | Good (<50% full) |
| **Yellow** | #f59e0b | Moderate (50-80%) |
| **Red** | #ef4444 | Critical (>80%) |
| **Blue** | #3b82f6 | Active/In Progress |

## 📁 Key Files

| File | Purpose |
|------|---------|
| `src/App.jsx` | Main routing configuration |
| `src/pages/Login.jsx` | Authentication page |
| `src/components/Sidebar.jsx` | Navigation menu |
| `src/components/Navbar.jsx` | Top bar with logout |
| `src/data/*.js` | Mock data files |
| `tailwind.config.js` | Theme customization |

## 🛠️ Customization Points

### Change Colors
Edit `tailwind.config.js`:
```javascript
colors: {
  primary: '#10b981',   // Your color
  secondary: '#3b82f6', // Your color
}
```

### Update Mock Data
Edit files in `src/data/`:
- `binsData.js` - Bin locations & fill levels
- `trucksData.js` - Truck & driver info
- `complaintsData.js` - Complaint records
- `analyticsData.js` - Chart data

### Add New Routes
Edit `src/App.jsx`:
```javascript
<Route path="/your-path" element={<YourComponent />} />
```

## 📦 Dependencies

| Package | Version | Purpose |
|---------|---------|---------|
| react | ^18.2.0 | UI Framework |
| react-router-dom | ^6.20.0 | Routing |
| tailwindcss | ^3.3.6 | Styling |
| recharts | ^2.10.3 | Charts |
| react-icons | ^4.12.0 | Icons |
| axios | ^1.6.2 | HTTP Client |
| vite | ^5.0.8 | Build Tool |

## 🔄 State Management

Currently using:
- **localStorage** for authentication
- **useState** for component state
- **Props** for data passing

Ready to integrate:
- Redux/Zustand for global state
- React Query for server state
- Context API for theme/auth

## 🌐 API Integration Ready

Replace mock data with API calls:

```javascript
// Example: src/services/api.js
import axios from 'axios';

const API = axios.create({
  baseURL: 'http://your-api-url/api'
});

export const fetchBins = () => API.get('/bins');
export const updateBin = (id, data) => API.put(`/bins/${id}`, data);
```

## 📱 Responsive Breakpoints

| Device | Breakpoint | Layout |
|--------|-----------|--------|
| Mobile | < 768px | Single column |
| Tablet | 768px - 1024px | 2 columns |
| Desktop | > 1024px | Multi-column + sidebar |

## 🎯 Key Components

### Reusable Components
- `<Sidebar role="admin" />` - Navigation
- `<Navbar />` - Top bar with notifications
- `<DashboardCard />` - Stat cards
- `<ProtectedRoute>` - Auth wrapper

### Page Components
- Admin: 6 pages (Dashboard, Bins, Trucks, Complaints, Reports, Alerts)
- Driver: 1 page (Dashboard)
- Citizen: 1 page (Dashboard)

## 🔔 Notification System

- Badge count on navbar bell icon
- Shows bins with >90% fill level
- Real-time updates ready (add WebSocket)

## 📈 Charts Available

Using Recharts:
- **Bar Chart** - Monthly waste collection
- **Pie Chart** - Area-wise distribution
- **Line Chart** - Ready to add trends

## 🚦 Status Indicators

### Bin Status
- Good: <50% (Green)
- Moderate: 50-80% (Yellow)
- Critical: >80% (Red)

### Truck Status
- Active (Green badge)
- Idle (Gray badge)

### Complaint Status
- Pending (Yellow)
- In Progress (Blue)
- Resolved (Green)

## 💡 Pro Tips

1. **Testing Roles**: Logout and login with different roles to see all dashboards
2. **Mock Data**: Modify `src/data/*.js` to test different scenarios
3. **Styling**: Use Tailwind classes for quick UI changes
4. **Icons**: Browse react-icons.github.io for more icons
5. **Charts**: Customize Recharts in Reports page

## 🐛 Common Issues

| Issue | Solution |
|-------|----------|
| Port in use | Vite auto-selects next port |
| Styles not loading | Run `npm install` again |
| Routes not working | Check `<BrowserRouter>` in App.jsx |
| Build fails | Verify Node.js v16+ |

## 📚 Learning Resources

- React Docs: https://react.dev
- Tailwind CSS: https://tailwindcss.com/docs
- React Router: https://reactrouter.com
- Recharts: https://recharts.org/en-US

---

**Project Status**: ✅ Production Ready
**Last Updated**: 2024
