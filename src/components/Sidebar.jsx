import { Link, useLocation } from 'react-router-dom';
import { FaTachometerAlt, FaTrash, FaTruck, FaChartBar, FaExclamationTriangle, FaBell } from 'react-icons/fa';

const Sidebar = ({ role }) => {
  const location = useLocation();

  const adminLinks = [
    { path: '/admin/dashboard', icon: FaTachometerAlt, label: 'Dashboard' },
    { path: '/admin/bins', icon: FaTrash, label: 'Smart Bins' },
    { path: '/admin/trucks', icon: FaTruck, label: 'Trucks' },
    { path: '/admin/complaints', icon: FaExclamationTriangle, label: 'Complaints' },
    { path: '/admin/reports', icon: FaChartBar, label: 'Reports' },
    { path: '/admin/alerts', icon: FaBell, label: 'Alerts' },
  ];

  const driverLinks = [
    { path: '/driver/dashboard', icon: FaTachometerAlt, label: 'Dashboard' },
    { path: '/driver/route', icon: FaTruck, label: 'My Route' },
  ];

  const citizenLinks = [
    { path: '/citizen/dashboard', icon: FaTachometerAlt, label: 'Dashboard' },
    { path: '/citizen/complaints', icon: FaExclamationTriangle, label: 'My Complaints' },
  ];

  const links = role === 'admin' ? adminLinks : role === 'driver' ? driverLinks : citizenLinks;

  return (
    <div className="bg-gradient-to-b from-primary to-secondary text-white w-64 min-h-screen p-4 fixed left-0 top-0">
      <div className="mb-8">
        <h1 className="text-2xl font-bold">Smart Waste</h1>
        <p className="text-sm opacity-80">Management System</p>
      </div>
      <nav>
        {links.map((link) => {
          const Icon = link.icon;
          const isActive = location.pathname === link.path;
          return (
            <Link
              key={link.path}
              to={link.path}
              className={`flex items-center gap-3 p-3 rounded-lg mb-2 transition-all ${
                isActive ? 'bg-white text-primary' : 'hover:bg-white/10'
              }`}
            >
              <Icon size={20} />
              <span>{link.label}</span>
            </Link>
          );
        })}
      </nav>
    </div>
  );
};

export default Sidebar;
