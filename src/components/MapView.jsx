import React, { useState, useEffect, useRef, useCallback } from 'react';
import { MapContainer, TileLayer, Marker, Popup, Polyline, useMapEvents } from 'react-leaflet';
import { Box, Button, Chip, Typography, Paper } from '@mui/material';
import { MyLocation, Home, Warning, Report, Block } from '@mui/icons-material';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

const createCustomIcon = (color, IconComponent) => {
  return L.divIcon({
    html: `<div style="background-color: ${color}; border-radius: 50%; width: 30px; height: 30px; display: flex; align-items: center; justify-content: center; border: 2px solid white; box-shadow: 0 2px 4px rgba(0,0,0,0.3);">
      <span style="color: white; font-size: 16px;">⚑</span>
    </div>`,
    className: 'custom-marker',
    iconSize: [30, 30],
    iconAnchor: [15, 15]
  });
};

const shelterIcon = createCustomIcon('#4CAF50');
const roadClosureIcon = createCustomIcon('#F44336');
const situationIcon = createCustomIcon('#FF9800');


const LocationMarker = ({ userLocation, setUserLocation }) => {
  useMapEvents({
    click(e) {
      setUserLocation([e.latlng.lat, e.latlng.lng]);
    },
  });

  return userLocation ? (
    <Marker position={userLocation}>
      <Popup>Your current location</Popup>
    </Marker>
  ) : null;
};

const MapView = () => {
  const [userLocation, setUserLocation] = useState(null);
  const [nearestShelter, setNearestShelter] = useState(null);
  const [routeCoords, setRouteCoords] = useState([]);
  const [nearbyLocations, setNearbyLocations] = useState({ shelters: [], closures: [], situations: [] });
  const [dynamicLocations, setDynamicLocations] = useState({ shelters: [], closures: [], situations: [] });
  const mapRef = useRef();

  const getShelterCapacityColor = (occupied, capacity) => {
    const percentage = (occupied / capacity) * 100;
    if (percentage <= 70) return 'success';
    if (percentage <= 99) return 'warning';
    return 'error';
  };

  const calculateDistance = (loc1, loc2) => {
    return Math.sqrt(
      Math.pow(loc2.lat - loc1[0], 2) + Math.pow(loc2.lng - loc1[1], 2)
    );
  };

  const generateNearbyLocations = useCallback((userLoc) => {
    if (!userLoc) return { shelters: [], closures: [], situations: [] };
    
    const [userLat, userLng] = userLoc;
    
    // Generate random offsets within ~5km radius (roughly 0.05 degrees)
    const generateRandomOffset = () => ({
      lat: (Math.random() - 0.5) * 0.05,
      lng: (Math.random() - 0.5) * 0.05
    });

    // Generate nearby shelters
    const shelterNames = [
      'Community Emergency Center', 'City Relief Shelter', 'Emergency Safe Zone',
      'Public Safety Hub', 'Crisis Response Center', 'Disaster Relief Station'
    ];
    
    const nearShelters = shelterNames.slice(0, 4).map((name, index) => {
      const offset = generateRandomOffset();
      return {
        id: `nearby_shelter_${index}`,
        lat: userLat + offset.lat,
        lng: userLng + offset.lng,
        name: name,
        capacity: 80 + Math.floor(Math.random() * 120),
        occupied: 30 + Math.floor(Math.random() * 80)
      };
    });

    // Generate nearby road closures
    const closureReasons = [
      'Construction work in progress', 'Accident reported', 'Weather-related closure',
      'Emergency response blocking road', 'Utility work ongoing'
    ];
    
    const nearClosures = closureReasons.slice(0, 3).map((reason, index) => {
      const offset = generateRandomOffset();
      return {
        id: `nearby_closure_${index}`,
        lat: userLat + offset.lat,
        lng: userLng + offset.lng,
        reason: reason
      };
    });

    // Generate nearby situations
    const situationDescriptions = [
      { desc: 'Medical assistance requested', priority: 'high' },
      { desc: 'Power outage reported in area', priority: 'medium' },
      { desc: 'Traffic incident with injuries', priority: 'high' },
      { desc: 'Missing person report filed', priority: 'medium' },
      { desc: 'Structural damage assessment needed', priority: 'high' }
    ];
    
    const nearSituations = situationDescriptions.slice(0, 3).map((situation, index) => {
      const offset = generateRandomOffset();
      return {
        id: `nearby_situation_${index}`,
        lat: userLat + offset.lat,
        lng: userLng + offset.lng,
        description: situation.desc,
        priority: situation.priority
      };
    });

    return {
      shelters: nearShelters,
      closures: nearClosures,
      situations: nearSituations
    };
  }, []);

  const findNearbyLocations = useCallback((location, locationsData) => {
    if (!location || !locationsData) return { shelters: [], closures: [], situations: [] };

    const nearbyShelters = locationsData.shelters
      .map(shelter => ({ ...shelter, distance: calculateDistance(location, shelter) }))
      .sort((a, b) => a.distance - b.distance);

    const nearbyClosures = locationsData.closures
      .map(closure => ({ ...closure, distance: calculateDistance(location, closure) }))
      .sort((a, b) => a.distance - b.distance);

    const nearbySituations = locationsData.situations
      .map(situation => ({ ...situation, distance: calculateDistance(location, situation) }))
      .sort((a, b) => a.distance - b.distance);

    return {
      shelters: nearbyShelters,
      closures: nearbyClosures,
      situations: nearbySituations
    };
  }, []);

  const findNearestUnderCapacityShelter = useCallback((location, sheltersData) => {
    if (!location || !sheltersData || sheltersData.length === 0) return null;
    
    const underCapacityShelters = sheltersData.filter(shelter => shelter.occupied < shelter.capacity);
    
    if (underCapacityShelters.length === 0) {
      return sheltersData.reduce((nearest, shelter) => {
        const distance = calculateDistance(location, shelter);
        const nearestDistance = calculateDistance(location, nearest);
        return distance < nearestDistance ? shelter : nearest;
      });
    }
    
    return underCapacityShelters.reduce((nearest, shelter) => {
      const distance = calculateDistance(location, shelter);
      const nearestDistance = calculateDistance(location, nearest);
      return distance < nearestDistance ? shelter : nearest;
    });
  }, []);

  const createDemoRoute = (from, to) => {
    const latDiff = to.lat - from[0];
    const lngDiff = to.lng - from[1];
    const steps = 10;
    
    const route = [];
    for (let i = 0; i <= steps; i++) {
      const lat = from[0] + (latDiff * i / steps) + (Math.random() - 0.5) * 0.002;
      const lng = from[1] + (lngDiff * i / steps) + (Math.random() - 0.5) * 0.002;
      route.push([lat, lng]);
    }
    
    return route;
  };

  const locateMe = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const location = [position.coords.latitude, position.coords.longitude];
          setUserLocation(location);
          if (mapRef.current) {
            mapRef.current.setView(location, 13);
          }
        },
        (error) => {
          console.error('Error getting location:', error);
          // Fallback to San Francisco coordinates if geolocation fails
          const fallbackLocation = [37.7749, -122.4194];
          setUserLocation(fallbackLocation);
          if (mapRef.current) {
            mapRef.current.setView(fallbackLocation, 13);
          }
          alert('Could not get your location. Using default location. Please allow location access for accurate results.');
        },
        { 
          enableHighAccuracy: true, 
          maximumAge: 60000, // Cache for 1 minute
          timeout: 10000 // 10 second timeout
        }
      );
    } else {
      alert('Geolocation is not supported by this browser.');
      const fallbackLocation = [37.7749, -122.4194];
      setUserLocation(fallbackLocation);
      if (mapRef.current) {
        mapRef.current.setView(fallbackLocation, 13);
      }
    }
  };

  useEffect(() => {
    if (userLocation) {
      // Generate dynamic locations around user's GPS position
      const generated = generateNearbyLocations(userLocation);
      setDynamicLocations(generated);
      
      const nearest = findNearestUnderCapacityShelter(userLocation, generated.shelters);
      setNearestShelter(nearest);
      
      const nearby = findNearbyLocations(userLocation, generated);
      setNearbyLocations(nearby);
      
      if (nearest) {
        const route = createDemoRoute(userLocation, nearest);
        setRouteCoords(route);
      }
    }
  }, [userLocation, findNearbyLocations, findNearestUnderCapacityShelter, generateNearbyLocations]);

  useEffect(() => {
    locateMe();
  }, []);

  const defaultCenter = [37.7749, -122.4194];

  return (
    <Box sx={{ height: '100%', position: 'relative' }}>
      <MapContainer
        center={defaultCenter}
        zoom={12}
        style={{ height: '100%', width: '100%' }}
        ref={mapRef}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        
        <LocationMarker userLocation={userLocation} setUserLocation={setUserLocation} />
        
        {dynamicLocations.shelters.map(shelter => (
          <Marker 
            key={shelter.id} 
            position={[shelter.lat, shelter.lng]} 
            icon={shelterIcon}
          >
            <Popup>
              <Box>
                <Typography variant="subtitle2" sx={{ fontWeight: 'bold', mb: 1 }}>
                  <Home sx={{ fontSize: 16, mr: 1, verticalAlign: 'middle' }} />
                  {shelter.name}
                </Typography>
                <Chip 
                  label={`${shelter.occupied}/${shelter.capacity}`}
                  color={getShelterCapacityColor(shelter.occupied, shelter.capacity)}
                  size="small"
                />
              </Box>
            </Popup>
          </Marker>
        ))}
        
        {dynamicLocations.closures.map(closure => (
          <Marker 
            key={closure.id} 
            position={[closure.lat, closure.lng]} 
            icon={roadClosureIcon}
          >
            <Popup>
              <Box>
                <Typography variant="subtitle2" sx={{ fontWeight: 'bold', mb: 1 }}>
                  <Block sx={{ fontSize: 16, mr: 1, verticalAlign: 'middle' }} />
                  Road Closure
                </Typography>
                <Typography variant="body2">{closure.reason}</Typography>
              </Box>
            </Popup>
          </Marker>
        ))}
        
        {dynamicLocations.situations.map(situation => (
          <Marker 
            key={situation.id} 
            position={[situation.lat, situation.lng]} 
            icon={situationIcon}
          >
            <Popup>
              <Box>
                <Typography variant="subtitle2" sx={{ fontWeight: 'bold', mb: 1 }}>
                  <Report sx={{ fontSize: 16, mr: 1, verticalAlign: 'middle' }} />
                  Situation Report
                </Typography>
                <Typography variant="body2" sx={{ mb: 1 }}>
                  {situation.description}
                </Typography>
                <Chip 
                  label={situation.priority.toUpperCase()} 
                  color={situation.priority === 'high' ? 'error' : 'warning'}
                  size="small"
                />
              </Box>
            </Popup>
          </Marker>
        ))}
        
        {routeCoords.length > 0 && (
          <Polyline 
            positions={routeCoords} 
            color="blue" 
            weight={4} 
            opacity={0.7} 
            dashArray="10, 10"
          />
        )}
      </MapContainer>
      
      <Paper 
        sx={{ 
          position: 'absolute', 
          top: 16, 
          right: 16, 
          p: 2, 
          zIndex: 1000,
          backgroundColor: 'rgba(255, 255, 255, 0.95)',
          maxWidth: 300,
          maxHeight: '80vh',
          overflow: 'auto'
        }}
      >
        <Button
          variant="contained"
          startIcon={<MyLocation />}
          onClick={locateMe}
          sx={{ mb: 2, width: '100%' }}
        >
          Locate Me
        </Button>
        
        {nearestShelter && (
          <Box sx={{ mb: 2 }}>
            <Typography variant="body2" sx={{ fontWeight: 'bold', mb: 1 }}>
              Nearest Shelter:
            </Typography>
            <Typography variant="body2" color="primary">
              {nearestShelter.name}
            </Typography>
            <Chip 
              label={`${nearestShelter.occupied}/${nearestShelter.capacity}`}
              color={getShelterCapacityColor(nearestShelter.occupied, nearestShelter.capacity)}
              size="small"
              sx={{ mt: 0.5 }}
            />
          </Box>
        )}

        {userLocation && (
          <Box>
            <Typography variant="h6" sx={{ mb: 2, fontWeight: 'bold' }}>
              Nearby Locations
            </Typography>

            {nearbyLocations.shelters.length > 0 && (
              <Box sx={{ mb: 2 }}>
                <Typography variant="subtitle2" sx={{ fontWeight: 'bold', mb: 1, color: '#4CAF50' }}>
                  <Home sx={{ fontSize: 16, mr: 1, verticalAlign: 'middle' }} />
                  Shelters ({nearbyLocations.shelters.length})
                </Typography>
                {nearbyLocations.shelters.slice(0, 3).map(shelter => (
                  <Box key={shelter.id} sx={{ mb: 1, pl: 1 }}>
                    <Typography variant="body2" sx={{ fontWeight: 'medium' }}>
                      {shelter.name}
                    </Typography>
                    <Chip 
                      label={`${shelter.occupied}/${shelter.capacity}`}
                      color={getShelterCapacityColor(shelter.occupied, shelter.capacity)}
                      size="small"
                      sx={{ mt: 0.5 }}
                    />
                  </Box>
                ))}
              </Box>
            )}

            {nearbyLocations.situations.length > 0 && (
              <Box sx={{ mb: 2 }}>
                <Typography variant="subtitle2" sx={{ fontWeight: 'bold', mb: 1, color: '#FF9800' }}>
                  <Warning sx={{ fontSize: 16, mr: 1, verticalAlign: 'middle' }} />
                  Active Situations ({nearbyLocations.situations.length})
                </Typography>
                {nearbyLocations.situations.slice(0, 2).map(situation => (
                  <Box key={situation.id} sx={{ mb: 1, pl: 1 }}>
                    <Typography variant="body2" sx={{ fontSize: '0.8rem' }}>
                      {situation.description}
                    </Typography>
                    <Chip 
                      label={situation.priority.toUpperCase()} 
                      color={situation.priority === 'high' ? 'error' : 'warning'}
                      size="small"
                      sx={{ mt: 0.5 }}
                    />
                  </Box>
                ))}
              </Box>
            )}

            {nearbyLocations.closures.length > 0 && (
              <Box>
                <Typography variant="subtitle2" sx={{ fontWeight: 'bold', mb: 1, color: '#F44336' }}>
                  <Block sx={{ fontSize: 16, mr: 1, verticalAlign: 'middle' }} />
                  Road Closures ({nearbyLocations.closures.length})
                </Typography>
                {nearbyLocations.closures.slice(0, 2).map(closure => (
                  <Box key={closure.id} sx={{ mb: 1, pl: 1 }}>
                    <Typography variant="body2" sx={{ fontSize: '0.8rem' }}>
                      {closure.reason}
                    </Typography>
                  </Box>
                ))}
              </Box>
            )}

            {nearbyLocations.shelters.length === 0 && 
             nearbyLocations.situations.length === 0 && 
             nearbyLocations.closures.length === 0 && (
              <Typography variant="body2" color="text.secondary">
                No nearby locations found within your area.
              </Typography>
            )}
          </Box>
        )}
      </Paper>
    </Box>
  );
};

export default MapView;