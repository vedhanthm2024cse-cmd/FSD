import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import AdminDashboard from './pages/admin/AdminDashboard';
import SmartBins from './pages/admin/SmartBins';
import Trucks from './pages/admin/Trucks';
import Complaints from './pages/admin/Complaints';
import Reports from './pages/admin/Reports';
import Alerts from './pages/admin/Alerts';
import DriverDashboard from './pages/driver/DriverDashboard';
import CitizenDashboard from './pages/citizen/CitizenDashboard';
import ProtectedRoute from './routes/ProtectedRoute';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="/login" element={<Login />} />
        
        {/* Admin Routes */}
        <Route path="/admin/dashboard" element={<ProtectedRoute><AdminDashboard /></ProtectedRoute>} />
        <Route path="/admin/bins" element={<ProtectedRoute><SmartBins /></ProtectedRoute>} />
        <Route path="/admin/trucks" element={<ProtectedRoute><Trucks /></ProtectedRoute>} />
        <Route path="/admin/complaints" element={<ProtectedRoute><Complaints /></ProtectedRoute>} />
        <Route path="/admin/reports" element={<ProtectedRoute><Reports /></ProtectedRoute>} />
        <Route path="/admin/alerts" element={<ProtectedRoute><Alerts /></ProtectedRoute>} />
        
        {/* Driver Routes */}
        <Route path="/driver/dashboard" element={<ProtectedRoute><DriverDashboard /></ProtectedRoute>} />
        <Route path="/driver/route" element={<ProtectedRoute><DriverDashboard /></ProtectedRoute>} />
        
        {/* Citizen Routes */}
        <Route path="/citizen/dashboard" element={<ProtectedRoute><CitizenDashboard /></ProtectedRoute>} />
        <Route path="/citizen/complaints" element={<ProtectedRoute><CitizenDashboard /></ProtectedRoute>} />
      </Routes>
    </Router>
  );
}

export default App;
