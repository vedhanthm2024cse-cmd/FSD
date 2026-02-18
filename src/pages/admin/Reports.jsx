import Sidebar from '../../components/Sidebar';
import Navbar from '../../components/Navbar';
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import { areaWiseData, wasteCollectionData, todayStats } from '../../data/analyticsData';
import { FaDownload } from 'react-icons/fa';

const Reports = () => {
  const COLORS = ['#10b981', '#3b82f6', '#f59e0b', '#ef4444'];

  return (
    <div className="flex">
      <Sidebar role="admin" />
      <div className="flex-1 ml-64">
        <Navbar />
        <div className="p-8 mt-20 bg-gray-50 min-h-screen">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-gray-800">Reports & Analytics</h2>
            <button className="flex items-center gap-2 bg-primary text-white px-6 py-2 rounded-lg hover:bg-green-600 transition">
              <FaDownload />
              Download Report
            </button>
          </div>

          {/* Collection Efficiency */}
          <div className="bg-white rounded-lg shadow-md p-6 mb-8">
            <h3 className="text-xl font-semibold text-gray-800 mb-4">Collection Efficiency</h3>
            <div className="flex items-center justify-center">
              <div className="text-center">
                <div className="text-6xl font-bold text-primary">{todayStats.collectionEfficiency}%</div>
                <p className="text-gray-600 mt-2">Overall Efficiency</p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
            {/* Area-wise Distribution */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-xl font-semibold text-gray-800 mb-4">Area-wise Waste Distribution</h3>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={areaWiseData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ area, percent }) => `${area}: ${(percent * 100).toFixed(0)}%`}
                    outerRadius={100}
                    fill="#8884d8"
                    dataKey="waste"
                  >
                    {areaWiseData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>

            {/* Monthly Collection */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-xl font-semibold text-gray-800 mb-4">Monthly Waste Collection (kg)</h3>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={wasteCollectionData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Bar dataKey="waste" fill="#10b981" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Summary Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="bg-white rounded-lg shadow-md p-6 text-center">
              <p className="text-gray-600 mb-2">Total Waste (6 months)</p>
              <p className="text-3xl font-bold text-primary">30,700 kg</p>
            </div>
            <div className="bg-white rounded-lg shadow-md p-6 text-center">
              <p className="text-gray-600 mb-2">Average/Month</p>
              <p className="text-3xl font-bold text-secondary">5,117 kg</p>
            </div>
            <div className="bg-white rounded-lg shadow-md p-6 text-center">
              <p className="text-gray-600 mb-2">Peak Collection</p>
              <p className="text-3xl font-bold text-warning">5,800 kg</p>
            </div>
            <div className="bg-white rounded-lg shadow-md p-6 text-center">
              <p className="text-gray-600 mb-2">Zones Covered</p>
              <p className="text-3xl font-bold text-danger">4</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Reports;
