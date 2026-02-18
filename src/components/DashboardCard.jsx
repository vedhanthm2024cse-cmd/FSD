const DashboardCard = ({ title, value, icon: Icon, color }) => {
  return (
    <div className={`bg-white rounded-lg shadow-md p-6 border-l-4 ${color}`}>
      <div className="flex justify-between items-center">
        <div>
          <p className="text-gray-500 text-sm">{title}</p>
          <h3 className="text-3xl font-bold text-gray-800 mt-2">{value}</h3>
        </div>
        <div className={`p-4 rounded-full ${color.replace('border-', 'bg-').replace('-500', '-100')}`}>
          <Icon size={32} className={color.replace('border-', 'text-')} />
        </div>
      </div>
    </div>
  );
};

export default DashboardCard;
