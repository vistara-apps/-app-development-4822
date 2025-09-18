import React from 'react';
import { amenityIcons, amenityLabels } from '../data/mockData';

const AmenityIcon = ({ type, size = 'md', showLabel = false }) => {
  const sizeClasses = {
    sm: 'text-xs',
    md: 'text-sm',
    lg: 'text-base'
  };

  const containerSizes = {
    sm: 'w-6 h-6',
    md: 'w-8 h-8',
    lg: 'w-10 h-10'
  };

  const icon = amenityIcons[type];
  const label = amenityLabels[type];

  if (!icon) return null;

  if (showLabel) {
    return (
      <div className="flex items-center gap-2">
        <div className={`${containerSizes[size]} bg-gray-100 rounded-md flex items-center justify-center ${sizeClasses[size]}`}>
          {icon}
        </div>
        <span className="text-sm text-text-secondary">{label}</span>
      </div>
    );
  }

  return (
    <div 
      className={`${containerSizes[size]} bg-gray-100 rounded-md flex items-center justify-center ${sizeClasses[size]}`}
      title={label}
    >
      {icon}
    </div>
  );
};

export default AmenityIcon;