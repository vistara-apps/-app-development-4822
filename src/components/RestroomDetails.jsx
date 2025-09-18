import React, { useState } from 'react';
import { X, Star, Camera, Accessibility, Baby, Wifi, Clock } from 'lucide-react';
import { usePaymentContext } from '../hooks/usePaymentContext';

const RestroomDetails = ({ restroom, onClose, onAddReview }) => {
  const [showPremiumFeatures, setShowPremiumFeatures] = useState(false);
  const [isPremiumUser, setIsPremiumUser] = useState(false);
  const { createSession } = usePaymentContext();

  const handlePremiumAccess = async () => {
    try {
      await createSession();
      setIsPremiumUser(true);
      setShowPremiumFeatures(true);
    } catch (error) {
      console.error('Payment failed:', error);
    }
  };

  const amenityIcons = {
    accessibility: <Accessibility className="w-5 h-5" />,
    changingTable: <Baby className="w-5 h-5" />,
    wifi: <Wifi className="w-5 h-5" />,
    '24h': <Clock className="w-5 h-5" />
  };

  return (
    <div className="fixed inset-0 z-40 flex items-end sm:items-center justify-center p-4">
      <div className="fixed inset-0 bg-black bg-opacity-50" onClick={onClose} />
      
      <div className="relative bg-surface rounded-t-lg sm:rounded-lg shadow-card w-full max-w-lg max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-surface p-4 border-b border-gray-200 flex items-center justify-between rounded-t-lg">
          <h2 className="text-xl font-bold text-text-primary">{restroom.name}</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        
        <div className="p-4 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="flex text-yellow-400">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    className={`w-5 h-5 ${
                      star <= restroom.averageRating ? 'fill-current' : ''
                    }`}
                  />
                ))}
              </div>
              <span className="font-semibold">{restroom.averageRating.toFixed(1)}</span>
              <span className="text-text-secondary">({restroom.reviewCount} reviews)</span>
            </div>
            
            <button
              onClick={onAddReview}
              className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-blue-600 transition-colors text-sm font-medium"
            >
              Add Review
            </button>
          </div>
          
          <div>
            <p className="text-text-secondary text-sm">{restroom.address}</p>
          </div>
          
          <div>
            <h3 className="font-semibold text-text-primary mb-2">Amenities</h3>
            <div className="flex flex-wrap gap-2">
              {restroom.amenities.map((amenity) => (
                <div
                  key={amenity}
                  className="flex items-center space-x-1 px-3 py-1 bg-gray-100 rounded-full text-sm"
                >
                  {amenityIcons[amenity]}
                  <span className="capitalize">{amenity.replace(/([A-Z])/g, ' $1').trim()}</span>
                </div>
              ))}
            </div>
          </div>
          
          {!isPremiumUser && (
            <div className="bg-gradient-to-r from-primary to-accent p-4 rounded-lg text-white">
              <h3 className="font-semibold mb-2">Unlock Premium Features</h3>
              <p className="text-sm mb-3">Get access to photos, detailed amenity info, and offline maps</p>
              <button
                onClick={handlePremiumAccess}
                className="bg-white text-primary px-4 py-2 rounded-lg font-medium hover:bg-gray-100 transition-colors"
              >
                Unlock for $0.001
              </button>
            </div>
          )}
          
          {(isPremiumUser || showPremiumFeatures) && (
            <>
              <div>
                <h3 className="font-semibold text-text-primary mb-2 flex items-center">
                  <Camera className="w-5 h-5 mr-2" />
                  Photos ({restroom.photoCount})
                </h3>
                <div className="grid grid-cols-2 gap-2">
                  {restroom.photos.map((photo) => (
                    <img
                      key={photo.photoId}
                      src={photo.imageUrl}
                      alt="Restroom"
                      className="w-full h-24 object-cover rounded-lg"
                    />
                  ))}
                </div>
              </div>
              
              <div>
                <h3 className="font-semibold text-text-primary mb-2">Premium Amenity Details</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span>Cleanliness Score</span>
                    <span className="font-medium">{restroom.cleanlinessScore}/10</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Last Cleaned</span>
                    <span className="font-medium">2 hours ago</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Toilet Paper</span>
                    <span className="font-medium text-green-600">Available</span>
                  </div>
                </div>
              </div>
            </>
          )}
          
          <div>
            <h3 className="font-semibold text-text-primary mb-2">Recent Reviews</h3>
            <div className="space-y-3 max-h-64 overflow-y-auto">
              {restroom.reviews.slice(0, 3).map((review) => (
                <div key={review.reviewId} className="border-b border-gray-100 pb-3 last:border-b-0">
                  <div className="flex items-center justify-between mb-1">
                    <span className="font-medium text-sm">{review.username}</span>
                    <div className="flex text-yellow-400">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <Star
                          key={star}
                          className={`w-4 h-4 ${
                            star <= review.rating ? 'fill-current' : ''
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                  <p className="text-sm text-text-secondary">{review.comment}</p>
                  <p className="text-xs text-text-secondary mt-1">
                    {new Date(review.submittedAt).toLocaleDateString()}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RestroomDetails;