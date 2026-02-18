import { useNavigate } from 'react-router-dom';
import { FaBell, FaUserCircle, FaSignOutAlt } from 'react-icons/fa';
import { binsData } from '../data/binsData';

const Navbar = () => {
  const navigate = useNavigate();
  const userRole = localStorage.getItem('userRole');
  const alertCount = binsData.filter(bin => bin.fillPercentage > 90).length;

  const handleLogout = () => {
    localStorage.removeItem('isAuthenticated');
    localStorage.removeItem('userRole');
    navigate('/login');
  };

  return (
    <div className="bg-white shadow-md p-4 flex justify-between items-center fixed top-0 right-0 left-64 z-10">
      <h2 className="text-xl font-semibold text-gray-800 capitalize">{userRole} Dashboard</h2>
      <div className="flex items-center gap-4">
        <div className="relative cursor-pointer">
          <FaBell size={24} className="text-gray-600" />
          {alertCount > 0 && (
            <span className="absolute -top-2 -right-2 bg-danger text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
              {alertCount}
            </span>
          )}
        </div>
        <div className="flex items-center gap-2">
          <FaUserCircle size={32} className="text-gray-600" />
          <span className="text-gray-700 capitalize">{userRole}</span>
        </div>
        <button
          onClick={handleLogout}
          className="flex items-center gap-2 bg-danger text-white px-4 py-2 rounded-lg hover:bg-red-600 transition"
        >
          <FaSignOutAlt />
          Logout
        </button>
      </div>
    </div>
  );
};

export default Navbar;
