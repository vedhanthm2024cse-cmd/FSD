import { useState } from 'react';
import Sidebar from '../../components/Sidebar';
import Navbar from '../../components/Navbar';
import { complaintsData } from '../../data/complaintsData';
import { FaPaperPlane, FaImage } from 'react-icons/fa';

const CitizenDashboard = () => {
  const [area, setArea] = useState('');
  const [description, setDescription] = useState('');
  const userComplaints = complaintsData.slice(0, 3);

  const handleSubmitComplaint = (e) => {
    e.preventDefault();
    alert('Complaint submitted successfully!');
    setArea('');
    setDescription('');
  };

  return (
    <div className="flex">
      <Sidebar role="citizen" />
      <div className="flex-1 ml-64">
        <Navbar />
        <div className="p-8 mt-20 bg-gray-50 min-h-screen">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Citizen Dashboard</h2>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Raise Complaint Form */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-xl font-semibold text-gray-800 mb-4">Raise a Complaint</h3>
              <form onSubmit={handleSubmitComplaint} className="space-y-4">
                <div>
                  <label className="block text-gray-700 mb-2 font-medium">Area/Location</label>
                  <input
                    type="text"
                    value={area}
                    onChange={(e) => setArea(e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                    placeholder="Enter area or location"
                    required
                  />
                </div>

                <div>
                  <label className="block text-gray-700 mb-2 font-medium">Description</label>
                  <textarea
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary"
                    placeholder="Describe the issue"
                    rows="4"
                    required
                  ></textarea>
                </div>

                <div>
                  <label className="block text-gray-700 mb-2 font-medium">Upload Image (Optional)</label>
                  <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center cursor-pointer hover:border-primary transition">
                    <FaImage size={32} className="mx-auto text-gray-400 mb-2" />
                    <p className="text-gray-600">Click to upload image</p>
                    <input type="file" className="hidden" accept="image/*" />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full flex items-center justify-center gap-2 bg-primary text-white py-3 rounded-lg font-semibold hover:bg-green-600 transition"
                >
                  <FaPaperPlane />
                  Submit Complaint
                </button>
              </form>
            </div>

            {/* My Complaints */}
            <div className="bg-white rounded-lg shadow-md p-6">
              <h3 className="text-xl font-semibold text-gray-800 mb-4">My Complaints</h3>
              <div className="space-y-4">
                {userComplaints.map((complaint) => (
                  <div key={complaint.id} className="border rounded-lg p-4">
                    <div className="flex justify-between items-start mb-2">
                      <h4 className="font-bold text-gray-800">{complaint.id}</h4>
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        complaint.status === 'Pending' ? 'bg-yellow-100 text-yellow-800' :
                        complaint.status === 'In Progress' ? 'bg-blue-100 text-blue-800' :
                        'bg-green-100 text-green-800'
                      }`}>
                        {complaint.status}
                      </span>
                    </div>
                    <p className="text-gray-600 mb-1"><strong>Area:</strong> {complaint.area}</p>
                    <p className="text-gray-600 mb-1"><strong>Description:</strong> {complaint.description}</p>
                    <p className="text-sm text-gray-500"><strong>Date:</strong> {complaint.date}</p>
                    {complaint.assignedDriver && (
                      <p className="text-sm text-gray-500"><strong>Assigned to:</strong> {complaint.assignedDriver}</p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Complaint Tracking */}
          <div className="bg-white rounded-lg shadow-md p-6 mt-6">
            <h3 className="text-xl font-semibold text-gray-800 mb-4">Complaint Tracking Status</h3>
            <div className="flex justify-between items-center max-w-3xl mx-auto">
              <div className="text-center">
                <div className="w-12 h-12 bg-yellow-500 rounded-full flex items-center justify-center text-white font-bold mb-2">1</div>
                <p className="text-sm text-gray-700">Pending</p>
              </div>
              <div className="flex-1 h-1 bg-gray-300 mx-2"></div>
              <div className="text-center">
                <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center text-white font-bold mb-2">2</div>
                <p className="text-sm text-gray-700">In Progress</p>
              </div>
              <div className="flex-1 h-1 bg-gray-300 mx-2"></div>
              <div className="text-center">
                <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center text-white font-bold mb-2">3</div>
                <p className="text-sm text-gray-700">Resolved</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CitizenDashboard;
