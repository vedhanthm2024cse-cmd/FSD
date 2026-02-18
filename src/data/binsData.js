export const binsData = [
  { id: 'BIN001', location: 'Park Street, Zone A', fillPercentage: 85, lat: 40.7128, lng: -74.0060, lastUpdated: '2024-01-15 10:30' },
  { id: 'BIN002', location: 'Main Square, Zone B', fillPercentage: 45, lat: 40.7580, lng: -73.9855, lastUpdated: '2024-01-15 10:25' },
  { id: 'BIN003', location: 'Market Area, Zone C', fillPercentage: 92, lat: 40.7489, lng: -73.9680, lastUpdated: '2024-01-15 10:35' },
  { id: 'BIN004', location: 'School Road, Zone A', fillPercentage: 60, lat: 40.7614, lng: -73.9776, lastUpdated: '2024-01-15 10:20' },
  { id: 'BIN005', location: 'Hospital Lane, Zone D', fillPercentage: 30, lat: 40.7589, lng: -73.9851, lastUpdated: '2024-01-15 10:15' },
  { id: 'BIN006', location: 'City Center, Zone B', fillPercentage: 95, lat: 40.7549, lng: -73.9840, lastUpdated: '2024-01-15 10:40' },
  { id: 'BIN007', location: 'Residential Area 1, Zone C', fillPercentage: 70, lat: 40.7282, lng: -74.0776, lastUpdated: '2024-01-15 10:10' },
  { id: 'BIN008', location: 'Industrial Zone, Zone D', fillPercentage: 55, lat: 40.7410, lng: -73.9896, lastUpdated: '2024-01-15 10:05' },
];

export const getBinStatus = (fillPercentage) => {
  if (fillPercentage >= 80) return { color: 'red', label: 'Critical' };
  if (fillPercentage >= 50) return { color: 'yellow', label: 'Moderate' };
  return { color: 'green', label: 'Good' };
};
