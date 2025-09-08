import React, { useState, useEffect, useRef } from 'react';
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

const MOCK_SHELTERS = [
  { id: 1, lat: 37.7849, lng: -122.4094, name: 'Golden Gate Shelter', capacity: 100, occupied: 65 },
  { id: 2, lat: 37.7749, lng: -122.4194, name: 'Mission Bay Center', capacity: 150, occupied: 145 },
  { id: 3, lat: 37.7949, lng: -122.3994, name: 'Presidio Safe Zone', capacity: 80, occupied: 25 },
  { id: 4, lat: 37.7649, lng: -122.4294, name: 'Castro Community Hub', capacity: 120, occupied: 95 }
];

const MOCK_ROAD_CLOSURES = [
  { id: 1, lat: 37.7799, lng: -122.4199, reason: 'Debris blocking road' },
  { id: 2, lat: 37.7699, lng: -122.4099, reason: 'Bridge damage' },
  { id: 3, lat: 37.7899, lng: -122.4299, reason: 'Flooding' }
];

const MOCK_SITUATIONS = [
  { id: 1, lat: 37.7779, lng: -122.4179, description: 'Medical emergency - 3 injured', priority: 'high' },
  { id: 2, lat: 37.7869, lng: -122.4069, description: 'Fire reported in building', priority: 'high' },
  { id: 3, lat: 37.7719, lng: -122.4219, description: 'Missing person report', priority: 'medium' }
];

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
  const [watchId, setWatchId] = useState(null);
  const [nearestShelter, setNearestShelter] = useState(null);
  const [routeCoords, setRouteCoords] = useState([]);
  const mapRef = useRef();

  const getShelterCapacityColor = (occupied, capacity) => {
    const percentage = (occupied / capacity) * 100;
    if (percentage <= 70) return 'success';
    if (percentage <= 99) return 'warning';
    return 'error';
  };

  const findNearestUnderCapacityShelter = (location) => {
    if (!location) return null;
    
    const underCapacityShelters = MOCK_SHELTERS.filter(shelter => shelter.occupied < shelter.capacity);
    
    if (underCapacityShelters.length === 0) {
      return MOCK_SHELTERS.reduce((nearest, shelter) => {
        const distance = Math.sqrt(
          Math.pow(shelter.lat - location[0], 2) + Math.pow(shelter.lng - location[1], 2)
        );
        const nearestDistance = Math.sqrt(
          Math.pow(nearest.lat - location[0], 2) + Math.pow(nearest.lng - location[1], 2)
        );
        return distance < nearestDistance ? shelter : nearest;
      });
    }
    
    return underCapacityShelters.reduce((nearest, shelter) => {
      const distance = Math.sqrt(
        Math.pow(shelter.lat - location[0], 2) + Math.pow(shelter.lng - location[1], 2)
      );
      const nearestDistance = Math.sqrt(
        Math.pow(nearest.lat - location[0], 2) + Math.pow(nearest.lng - location[1], 2)
      );
      return distance < nearestDistance ? shelter : nearest;
    });
  };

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
      const id = navigator.geolocation.watchPosition(
        (position) => {
          const location = [position.coords.latitude, position.coords.longitude];
          setUserLocation(location);
          if (mapRef.current) {
            mapRef.current.setView(location, 13);
          }
        },
        (error) => {
          console.error('Error getting location:', error);
          const fallbackLocation = [37.7749, -122.4194];
          setUserLocation(fallbackLocation);
          if (mapRef.current) {
            mapRef.current.setView(fallbackLocation, 13);
          }
        },
        { enableHighAccuracy: true, maximumAge: 10000, timeout: 5000 }
      );
      setWatchId(id);
    } else {
      const fallbackLocation = [37.7749, -122.4194];
      setUserLocation(fallbackLocation);
      if (mapRef.current) {
        mapRef.current.setView(fallbackLocation, 13);
      }
    }
  };

  useEffect(() => {
    if (userLocation) {
      const nearest = findNearestUnderCapacityShelter(userLocation);
      setNearestShelter(nearest);
      
      if (nearest) {
        const route = createDemoRoute(userLocation, nearest);
        setRouteCoords(route);
      }
    }
  }, [userLocation]);

  useEffect(() => {
    return () => {
      if (watchId) {
        navigator.geolocation.clearWatch(watchId);
      }
    };
  }, [watchId]);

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
        
        {MOCK_SHELTERS.map(shelter => (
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
        
        {MOCK_ROAD_CLOSURES.map(closure => (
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
        
        {MOCK_SITUATIONS.map(situation => (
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
          backgroundColor: 'rgba(255, 255, 255, 0.95)'
        }}
      >
        <Button
          variant="contained"
          startIcon={<MyLocation />}
          onClick={locateMe}
          sx={{ mb: nearestShelter ? 1 : 0 }}
        >
          Locate Me
        </Button>
        
        {nearestShelter && (
          <Box>
            <Typography variant="body2" sx={{ mt: 1, fontWeight: 'bold' }}>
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
      </Paper>
    </Box>
  );
};

export default MapView;