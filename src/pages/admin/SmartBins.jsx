import Sidebar from '../../components/Sidebar';
import Navbar from '../../components/Navbar';
import { binsData, getBinStatus } from '../../data/binsData';

const SmartBins = () => {
  return (
    <div className="flex">
      <Sidebar role="admin" />
      <div className="flex-1 ml-64">
        <Navbar />
        <div className="p-8 mt-20 bg-gray-50 min-h-screen">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Smart Bin Monitoring</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {binsData.map((bin) => {
              const status = getBinStatus(bin.fillPercentage);
              return (
                <div key={bin.id} className="bg-white rounded-lg shadow-md p-6 hover:shadow-xl transition">
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="text-lg font-bold text-gray-800">{bin.id}</h3>
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                      status.color === 'red' ? 'bg-red-100 text-red-800' :
                      status.color === 'yellow' ? 'bg-yellow-100 text-yellow-800' :
                      'bg-green-100 text-green-800'
                    }`}>
                      {status.label}
                    </span>
                  </div>
                  
                  <p className="text-gray-600 text-sm mb-4">{bin.location}</p>
                  
                  <div className="mb-4">
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-gray-600">Fill Level</span>
                      <span className="font-bold text-gray-800">{bin.fillPercentage}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-3">
                      <div
                        className={`h-3 rounded-full transition-all ${
                          status.color === 'red' ? 'bg-red-500' :
                          status.color === 'yellow' ? 'bg-yellow-500' :
                          'bg-green-500'
                        }`}
                        style={{ width: `${bin.fillPercentage}%` }}
                      ></div>
                    </div>
                  </div>
                  
                  <p className="text-xs text-gray-500">Last Updated: {bin.lastUpdated}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SmartBins;
