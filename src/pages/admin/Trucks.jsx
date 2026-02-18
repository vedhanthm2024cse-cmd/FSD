import Sidebar from '../../components/Sidebar';
import Navbar from '../../components/Navbar';
import { trucksData } from '../../data/trucksData';
import { FaTruck } from 'react-icons/fa';

const Trucks = () => {
  return (
    <div className="flex">
      <Sidebar role="admin" />
      <div className="flex-1 ml-64">
        <Navbar />
        <div className="p-8 mt-20 bg-gray-50 min-h-screen">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Truck Monitoring</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {trucksData.map((truck) => (
              <div key={truck.id} className="bg-white rounded-lg shadow-md p-6 hover:shadow-xl transition">
                <div className="flex items-center gap-4 mb-4">
                  <div className="bg-secondary p-3 rounded-full">
                    <FaTruck size={24} className="text-white" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-gray-800">{truck.id}</h3>
                    <p className="text-sm text-gray-600">{truck.driverName}</p>
                  </div>
                </div>
                
                <div className="space-y-2 mb-4">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Route:</span>
                    <span className="font-semibold text-gray-800">{truck.route}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Status:</span>
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      truck.status === 'Active' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
                    }`}>
                      {truck.status}
                    </span>
                  </div>
                </div>
                
                <p className="text-xs text-gray-500">Last Updated: {truck.lastUpdated}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Trucks;
