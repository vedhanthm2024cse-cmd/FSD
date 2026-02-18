import { useState } from 'react';
import Sidebar from '../../components/Sidebar';
import Navbar from '../../components/Navbar';
import { binsData } from '../../data/binsData';
import { FaTruck, FaMapMarkerAlt, FaCheckCircle } from 'react-icons/fa';

const DriverDashboard = () => {
  const [truckStatus, setTruckStatus] = useState('Active');
  const assignedBins = binsData.slice(0, 4);

  const handleCollectionUpdate = (binId) => {
    alert(`Bin ${binId} marked as collected!`);
  };

  return (
    <div className="flex">
      <Sidebar role="driver" />
      <div className="flex-1 ml-64">
        <Navbar />
        <div className="p-8 mt-20 bg-gray-50 min-h-screen">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Driver Dashboard</h2>

          {/* Truck Status */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <div className="bg-white rounded-lg shadow-md p-6">
              <div className="flex items-center gap-4 mb-4">
                <div className="bg-secondary p-4 rounded-full">
                  <FaTruck size={32} className="text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-800">Truck TRK001</h3>
                  <p className="text-gray-600">Driver: John Smith</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <span className="text-gray-700 font-medium">Status:</span>
                <select
                  value={truckStatus}
                  onChange={(e) => setTruckStatus(e.target.value)}
                  className={`px-4 py-2 rounded font-semibold ${
                    truckStatus === 'Active' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
                  }`}
                >
                  <option value="Active">Active</option>
                  <option value="Idle">Idle</option>
                </select>
              </div>
            </div>

            <div className="bg-white rounded-lg shadow-md p-6">
              <div className="flex items-center gap-4 mb-4">
                <div className="bg-primary p-4 rounded-full">
                  <FaMapMarkerAlt size={32} className="text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-800">Route Information</h3>
                  <p className="text-gray-600">Zone A - Route 1</p>
                </div>
              </div>
              <p className="text-gray-700">Total Bins: {assignedBins.length}</p>
              <p className="text-gray-700">Completed: 0 / {assignedBins.length}</p>
            </div>
          </div>

          {/* Assigned Bins */}
          <div className="bg-white rounded-lg shadow-md p-6 mb-8">
            <h3 className="text-xl font-semibold text-gray-800 mb-4">Assigned Bins</h3>
            <div className="space-y-4">
              {assignedBins.map((bin) => (
                <div key={bin.id} className="border rounded-lg p-4 flex justify-between items-center hover:bg-gray-50">
                  <div>
                    <h4 className="font-bold text-gray-800">{bin.id}</h4>
                    <p className="text-gray-600">{bin.location}</p>
                    <p className="text-sm text-gray-500">Fill Level: {bin.fillPercentage}%</p>
                  </div>
                  <button
                    onClick={() => handleCollectionUpdate(bin.id)}
                    className="flex items-center gap-2 bg-primary text-white px-4 py-2 rounded hover:bg-green-600 transition"
                  >
                    <FaCheckCircle />
                    Mark Collected
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Map Placeholder */}
          <div className="bg-white rounded-lg shadow-md p-6">
            <h3 className="text-xl font-semibold text-gray-800 mb-4">Route Map</h3>
            <div className="bg-gray-200 rounded-lg h-96 flex items-center justify-center">
              <p className="text-gray-500 text-lg">Map Integration Placeholder</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DriverDashboard;
