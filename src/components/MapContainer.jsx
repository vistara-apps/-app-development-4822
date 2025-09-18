import React, { useState, useEffect } from 'react';
import { MapContainer as LeafletMap, TileLayer, Marker, Popup } from 'react-leaflet';
import { mockRestrooms } from '../data/mockData';
import RestroomCard from './RestroomCard';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

// Fix for default markers in react-leaflet
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

const MapContainer = ({ onRestroomSelect, selectedRestroom, userLocation }) => {
  const [map, setMap] = useState(null);

  const defaultCenter = userLocation || [40.7589, -73.9851]; // Default to Central Park

  const createCustomIcon = (rating) => {
    const color = rating >= 4 ? '#10b981' : rating >= 3 ? '#f59e0b' : '#ef4444';
    return L.divIcon({
      className: 'custom-div-icon',
      html: `
        <div style="
          background-color: ${color};
          width: 30px;
          height: 30px;
          border-radius: 50% 50% 50% 0;
          border: 3px solid white;
          transform: rotate(-45deg);
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 2px 8px rgba(0,0,0,0.3);
        ">
          <span style="
            color: white;
            font-weight: bold;
            font-size: 12px;
            transform: rotate(45deg);
          ">${rating.toFixed(1)}</span>
        </div>
      `,
      iconSize: [30, 30],
      iconAnchor: [15, 30],
      popupAnchor: [0, -30]
    });
  };

  return (
    <div className="w-full h-full rounded-lg overflow-hidden shadow-card">
      <LeafletMap
        center={defaultCenter}
        zoom={13}
        className="w-full h-full"
        whenCreated={setMap}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        
        {mockRestrooms.map((restroom) => (
          <Marker
            key={restroom.restroomId}
            position={[restroom.latitude, restroom.longitude]}
            icon={createCustomIcon(restroom.averageRating)}
            eventHandlers={{
              click: () => onRestroomSelect(restroom)
            }}
          >
            <Popup>
              <div className="p-2 min-w-48">
                <RestroomCard restroom={restroom} variant="compact" />
              </div>
            </Popup>
          </Marker>
        ))}

        {userLocation && (
          <Marker
            position={userLocation}
            icon={L.divIcon({
              className: 'user-location-icon',
              html: `
                <div style="
                  background-color: #3b82f6;
                  width: 20px;
                  height: 20px;
                  border-radius: 50%;
                  border: 3px solid white;
                  box-shadow: 0 2px 8px rgba(0,0,0,0.3);
                "></div>
              `,
              iconSize: [20, 20],
              iconAnchor: [10, 10]
            })}
          >
            <Popup>Your Location</Popup>
          </Marker>
        )}
      </LeafletMap>
    </div>
  );
};

export default MapContainer;