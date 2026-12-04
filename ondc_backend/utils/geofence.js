// Haversine formula calculation for straight-line fallback distance
function haversineDistance(lat1, lon1, lat2, lon2) {
  const R = 6371; // Earth radius in km
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLon = (lon2 - lon1) * Math.PI / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
    Math.sin(dLon / 2) * Math.sin(dLon / 2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return Math.round((R * c) * 100) / 100;
}

// Validates driving distance over OSRM with Haversine fallback
async function validateDrivingDistance(chefLat, chefLng, userLat, userLng) {
  const straightLineKm = haversineDistance(chefLat, chefLng, userLat, userLng);
  
  try {
    const url = `https://router.project-osrm.org/route/v1/driving/${chefLng},${chefLat};${userLng},${userLat}?overview=false`;
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 3000);
    
    const response = await fetch(url, { signal: controller.signal });
    clearTimeout(timeout);
    
    if (response.ok) {
      const data = await response.json();
      if (data.routes && data.routes.length > 0) {
        const drivingDistanceKm = Math.round((data.routes[0].distance / 1000) * 100) / 100;
        return {
          isServiceable: drivingDistanceKm <= 9.0,
          distanceKm: drivingDistanceKm,
          mode: 'OSRM_DRIVING'
        };
      }
    }
  } catch (e) {
    console.warn('OSRM API offline or timed out, falling back to Haversine straight-line distance check.');
  }

  // Fallback to straight line (Haversine)
  return {
    isServiceable: straightLineKm <= 9.0,
    distanceKm: straightLineKm,
    mode: 'HAVERSINE_FALLBACK'
  };
}

module.exports = {
  haversineDistance,
  validateDrivingDistance
};
