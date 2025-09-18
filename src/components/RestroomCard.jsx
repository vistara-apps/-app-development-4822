import React from 'react';
import { Star, MapPin, Camera, MessageCircle, AlertCircle } from 'lucide-react';
import AmenityIcon from './AmenityIcon';

const RestroomCard = ({ restroom, variant = 'default', onSelect }) => {
  const isCompact = variant === 'compact';
  
  const getRatingColor = (rating) => {
    if (rating >= 4) return 'text-green-600';
    if (rating >= 3) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'open': return 'text-green-600';
      case 'maintenance': return 'text-yellow-600';
      case 'closed': return 'text-red-600';
      default: return 'text-gray-600';
    }
  };

  const getStatusText = (status) => {
    switch (status) {
      case 'open': return 'Open';
      case 'maintenance': return 'Under Maintenance';
      case 'closed': return 'Closed';
      default: return 'Unknown';
    }
  };

  if (isCompact) {
    return (
      <div className="bg-surface p-3 rounded-lg shadow-sm">
        <div className="flex items-start justify-between mb-2">
          <h3 className="text-sm font-semibold text-text-primary line-clamp-1">
            {restroom.name}
          </h3>
          <div className="flex items-center gap-1">
            <Star className={`w-3 h-3 ${getRatingColor(restroom.averageRating)}`} fill="currentColor" />
            <span className={`text-xs font-medium ${getRatingColor(restroom.averageRating)}`}>
              {restroom.averageRating.toFixed(1)}
            </span>
          </div>
        </div>
        
        <div className="flex items-center gap-1 mb-2">
          <MapPin className="w-3 h-3 text-text-secondary" />
          <span className="text-xs text-text-secondary line-clamp-1">
            {restroom.address}
          </span>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1">
              <Camera className="w-3 h-3 text-text-secondary" />
              <span className="text-xs text-text-secondary">{restroom.photoCount}</span>
            </div>
            <div className="flex items-center gap-1">
              <MessageCircle className="w-3 h-3 text-text-secondary" />
              <span className="text-xs text-text-secondary">{restroom.reviewCount}</span>
            </div>
          </div>
          <span className={`text-xs font-medium ${getStatusColor(restroom.status)}`}>
            {getStatusText(restroom.status)}
          </span>
        </div>

        {restroom.amenities.length > 0 && (
          <div className="flex items-center gap-1 mt-2">
            {restroom.amenities.slice(0, 3).map((amenity) => (
              <AmenityIcon key={amenity} type={amenity} size="sm" />
            ))}
            {restroom.amenities.length > 3 && (
              <span className="text-xs text-text-secondary">+{restroom.amenities.length - 3}</span>
            )}
          </div>
        )}
      </div>
    );
  }

  return (
    <div 
      className="bg-surface p-4 sm:p-6 rounded-lg shadow-card cursor-pointer hover:shadow-lg transition-shadow duration-200"
      onClick={() => onSelect && onSelect(restroom)}
    >
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-4">
        <div className="flex-1">
          <h3 className="text-lg sm:text-xl font-semibold text-text-primary mb-2">
            {restroom.name}
          </h3>
          <div className="flex items-center gap-2 mb-2">
            <MapPin className="w-4 h-4 text-text-secondary flex-shrink-0" />
            <span className="text-sm text-text-secondary">{restroom.address}</span>
          </div>
        </div>
        
        <div className="flex flex-col items-start sm:items-end gap-2">
          <div className="flex items-center gap-2">
            <Star className={`w-5 h-5 ${getRatingColor(restroom.averageRating)}`} fill="currentColor" />
            <span className={`text-lg font-bold ${getRatingColor(restroom.averageRating)}`}>
              {restroom.averageRating.toFixed(1)}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <AlertCircle className={`w-4 h-4 ${getStatusColor(restroom.status)}`} />
            <span className={`text-sm font-medium ${getStatusColor(restroom.status)}`}>
              {getStatusText(restroom.status)}
            </span>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-6 mb-4">
        <div className="flex items-center gap-2">
          <Camera className="w-4 h-4 text-text-secondary" />
          <span className="text-sm text-text-secondary">{restroom.photoCount} photos</span>
        </div>
        <div className="flex items-center gap-2">
          <MessageCircle className="w-4 h-4 text-text-secondary" />
          <span className="text-sm text-text-secondary">{restroom.reviewCount} reviews</span>
        </div>
      </div>

      {restroom.amenities.length > 0 && (
        <div className="border-t pt-4">
          <h4 className="text-sm font-medium text-text-primary mb-3">Amenities</h4>
          <div className="flex flex-wrap gap-3">
            {restroom.amenities.map((amenity) => (
              <AmenityIcon key={amenity} type={amenity} size="md" showLabel />
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default RestroomCard;