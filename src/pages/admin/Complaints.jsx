import { useState } from 'react';
import Sidebar from '../../components/Sidebar';
import Navbar from '../../components/Navbar';
import { complaintsData } from '../../data/complaintsData';
import { trucksData } from '../../data/trucksData';

const Complaints = () => {
  const [complaints, setComplaints] = useState(complaintsData);

  const handleStatusChange = (id, newStatus) => {
    setComplaints(complaints.map(c => c.id === id ? { ...c, status: newStatus } : c));
  };

  const handleAssignDriver = (id, driver) => {
    setComplaints(complaints.map(c => c.id === id ? { ...c, assignedDriver: driver } : c));
  };

  return (
    <div className="flex">
      <Sidebar role="admin" />
      <div className="flex-1 ml-64">
        <Navbar />
        <div className="p-8 mt-20 bg-gray-50 min-h-screen">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Complaint Management</h2>
          
          <div className="bg-white rounded-lg shadow-md overflow-hidden">
            <table className="w-full">
              <thead className="bg-gray-100">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase">ID</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase">Citizen</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase">Area</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase">Description</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase">Status</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase">Assign Driver</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-700 uppercase">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {complaints.map((complaint) => (
                  <tr key={complaint.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 text-sm font-medium text-gray-800">{complaint.id}</td>
                    <td className="px-6 py-4 text-sm text-gray-600">{complaint.citizenName}</td>
                    <td className="px-6 py-4 text-sm text-gray-600">{complaint.area}</td>
                    <td className="px-6 py-4 text-sm text-gray-600">{complaint.description}</td>
                    <td className="px-6 py-4">
                      <select
                        value={complaint.status}
                        onChange={(e) => handleStatusChange(complaint.id, e.target.value)}
                        className={`px-3 py-1 rounded text-xs font-semibold ${
                          complaint.status === 'Pending' ? 'bg-yellow-100 text-yellow-800' :
                          complaint.status === 'In Progress' ? 'bg-blue-100 text-blue-800' :
                          'bg-green-100 text-green-800'
                        }`}
                      >
                        <option value="Pending">Pending</option>
                        <option value="In Progress">In Progress</option>
                        <option value="Resolved">Resolved</option>
                      </select>
                    </td>
                    <td className="px-6 py-4">
                      <select
                        value={complaint.assignedDriver || ''}
                        onChange={(e) => handleAssignDriver(complaint.id, e.target.value)}
                        className="px-3 py-1 border border-gray-300 rounded text-sm"
                      >
                        <option value="">Select Driver</option>
                        {trucksData.map((truck) => (
                          <option key={truck.id} value={truck.driverName}>
                            {truck.driverName}
                          </option>
                        ))}
                      </select>
                    </td>
                    <td className="px-6 py-4">
                      <button className="bg-primary text-white px-4 py-1 rounded text-sm hover:bg-green-600">
                        Update
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Complaints;
