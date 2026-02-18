import { FaTrash, FaExclamationCircle, FaTruck, FaWeight } from 'react-icons/fa';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import Sidebar from '../../components/Sidebar';
import Navbar from '../../components/Navbar';
import DashboardCard from '../../components/DashboardCard';
import { binsData } from '../../data/binsData';
import { trucksData } from '../../data/trucksData';
import { complaintsData } from '../../data/complaintsData';
import { wasteCollectionData, todayStats } from '../../data/analyticsData';

const AdminDashboard = () => {
  const filledBins = binsData.filter(bin => bin.fillPercentage >= 80).length;
  const activeTrucks = trucksData.filter(truck => truck.status === 'Active').length;
  const recentComplaints = complaintsData.slice(0, 3);
  const criticalBins = binsData.filter(bin => bin.fillPercentage > 90);

  return (
    <div className="flex">
      <Sidebar role="admin" />
      <div className="flex-1 ml-64">
        <Navbar />
        <div className="p-8 mt-20 bg-gray-50 min-h-screen">
          {/* Dashboard Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <DashboardCard
              title="Total Bins"
              value={todayStats.totalBins}
              icon={FaTrash}
              color="border-primary"
            />
            <DashboardCard
              title="Filled Bins"
              value={filledBins}
              icon={FaExclamationCircle}
              color="border-warning"
            />
            <DashboardCard
              title="Active Trucks"
              value={activeTrucks}
              icon={FaTruck}
              color="border-secondary"
            />
            <DashboardCard
              title="Today's Collection"
              value={`${todayStats.todayWasteCollection} kg`}
              icon={FaWeight}
              color="border-primary"
            />
          </div>

          {/* Waste Collection Chart */}
          <div className="bg-white rounded-lg shadow-md p-6 mb-8">
            <h3 className="text-xl font-semibold text-gray-800 mb-4">Monthly Waste Collection</h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={wasteCollectionData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="waste" fill="#10b981" />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Recent Complaints */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-xl font-semibold text-gray-800 mb-4">Recent Complaints</h3>
              <div className="space-y-3">
                {recentComplaints.map((complaint) => (
                  <div key={complaint.id} className="border-l-4 border-warning pl-4 py-2">
                    <p className="font-semibold text-gray-800">{complaint.area}</p>
                    <p className="text-sm text-gray-600">{complaint.description}</p>
                    <span className={`text-xs px-2 py-1 rounded ${
                      complaint.status === 'Pending' ? 'bg-yellow-100 text-yellow-800' :
                      complaint.status === 'In Progress' ? 'bg-blue-100 text-blue-800' :
                      'bg-green-100 text-green-800'
                    }`}>
                      {complaint.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Critical Alerts */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-xl font-semibold text-gray-800 mb-4">Critical Alerts (>90%)</h3>
              <div className="space-y-3">
                {criticalBins.map((bin) => (
                  <div key={bin.id} className="border-l-4 border-danger pl-4 py-2">
                    <p className="font-semibold text-gray-800">{bin.id}</p>
                    <p className="text-sm text-gray-600">{bin.location}</p>
                    <p className="text-danger font-bold">{bin.fillPercentage}% Full</p>
                  </div>
                ))}
                {criticalBins.length === 0 && (
                  <p className="text-gray-500 text-center py-4">No critical alerts</p>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
