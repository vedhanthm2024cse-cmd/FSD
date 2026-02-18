import Sidebar from '../../components/Sidebar';
import Navbar from '../../components/Navbar';
import { binsData } from '../../data/binsData';
import { FaExclamationTriangle } from 'react-icons/fa';

const Alerts = () => {
  const criticalBins = binsData.filter(bin => bin.fillPercentage > 90);
  const warningBins = binsData.filter(bin => bin.fillPercentage >= 80 && bin.fillPercentage <= 90);

  return (
    <div className="flex">
      <Sidebar role="admin" />
      <div className="flex-1 ml-64">
        <Navbar />
        <div className="p-8 mt-20 bg-gray-50 min-h-screen">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Alerts & Notifications</h2>

          {/* Critical Alerts */}
          <div className="mb-8">
            <h3 className="text-xl font-semibold text-danger mb-4 flex items-center gap-2">
              <FaExclamationTriangle />
              Critical Alerts (&gt;90%)
            </h3>
            <div className="space-y-4">
              {criticalBins.map((bin) => (
                <div key={bin.id} className="bg-white rounded-lg shadow-md p-6 border-l-4 border-danger">
                  <div className="flex justify-between items-start">
                    <div>
                      <h4 className="text-lg font-bold text-gray-800">{bin.id}</h4>
                      <p className="text-gray-600">{bin.location}</p>
                      <p className="text-sm text-gray-500 mt-2">Last Updated: {bin.lastUpdated}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-3xl font-bold text-danger">{bin.fillPercentage}%</p>
                      <button className="mt-2 bg-danger text-white px-4 py-2 rounded hover:bg-red-600 transition">
                        Dispatch Truck
                      </button>
                    </div>
                  </div>
                </div>
              ))}
              {criticalBins.length === 0 && (
                <p className="text-gray-500 text-center py-8">No critical alerts at this time</p>
              )}
            </div>
          </div>

          {/* Warning Alerts */}
          <div>
            <h3 className="text-xl font-semibold text-warning mb-4 flex items-center gap-2">
              <FaExclamationTriangle />
              Warning Alerts (80-90%)
            </h3>
            <div className="space-y-4">
              {warningBins.map((bin) => (
                <div key={bin.id} className="bg-white rounded-lg shadow-md p-6 border-l-4 border-warning">
                  <div className="flex justify-between items-start">
                    <div>
                      <h4 className="text-lg font-bold text-gray-800">{bin.id}</h4>
                      <p className="text-gray-600">{bin.location}</p>
                      <p className="text-sm text-gray-500 mt-2">Last Updated: {bin.lastUpdated}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-3xl font-bold text-warning">{bin.fillPercentage}%</p>
                      <button className="mt-2 bg-warning text-white px-4 py-2 rounded hover:bg-yellow-600 transition">
                        Schedule Collection
                      </button>
                    </div>
                  </div>
                </div>
              ))}
              {warningBins.length === 0 && (
                <p className="text-gray-500 text-center py-8">No warning alerts at this time</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Alerts;
