import React, { useState } from 'react';
import { Star, Camera, MessageCircle, Plus, X, Clock, MapPin } from 'lucide-react';
import { mockReviews, mockUsers } from '../data/mockData';
import AmenityIcon from './AmenityIcon';
import ReviewForm from './ReviewForm';

const RestroomDetail = ({ restroom, onClose, onReviewSubmit }) => {
  const [showReviewForm, setShowReviewForm] = useState(false);
  
  const restroomReviews = mockReviews.filter(r => r.restroomId === restroom.restroomId);
  
  const handleReviewSubmit = async (review) => {
    await onReviewSubmit(review);
    setShowReviewForm(false);
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const getUserById = (userId) => {
    return mockUsers.find(u => u.userId === userId) || { username: 'Anonymous' };
  };

  const getRatingColor = (rating) => {
    if (rating >= 4) return 'text-green-600';
    if (rating >= 3) return 'text-yellow-600';
    return 'text-red-600';
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-40">
      <div className="bg-surface rounded-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-surface border-b border-gray-100 p-6 rounded-t-xl">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <h2 className="text-2xl font-bold text-text-primary mb-2">{restroom.name}</h2>
              <div className="flex items-center gap-2 mb-3">
                <MapPin className="w-4 h-4 text-text-secondary" />
                <span className="text-text-secondary">{restroom.address}</span>
              </div>
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                  <Star className={`w-5 h-5 ${getRatingColor(restroom.averageRating)}`} fill="currentColor" />
                  <span className={`text-lg font-bold ${getRatingColor(restroom.averageRating)}`}>
                    {restroom.averageRating.toFixed(1)}
                  </span>
                </div>
                <div className="flex items-center gap-2 text-text-secondary">
                  <MessageCircle className="w-4 h-4" />
                  <span className="text-sm">{restroom.reviewCount} reviews</span>
                </div>
                <div className="flex items-center gap-2 text-text-secondary">
                  <Camera className="w-4 h-4" />
                  <span className="text-sm">{restroom.photoCount} photos</span>
                </div>
              </div>
            </div>
            <button
              onClick={onClose}
              className="text-text-secondary hover:text-text-primary transition-colors ml-4"
            >
              <X className="w-6 h-6" />
            </button>
          </div>
        </div>

        <div className="p-6 space-y-6">
          {restroom.amenities.length > 0 && (
            <div>
              <h3 className="text-lg font-semibold text-text-primary mb-3">Amenities</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {restroom.amenities.map((amenity) => (
                  <AmenityIcon key={amenity} type={amenity} size="md" showLabel />
                ))}
              </div>
            </div>
          )}

          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-text-primary">Reviews</h3>
            <button
              onClick={() => setShowReviewForm(true)}
              className="flex items-center gap-2 px-4 py-2 bg-primary text-white rounded-lg hover:bg-blue-600 transition-colors"
            >
              <Plus className="w-4 h-4" />
              Add Review
            </button>
          </div>

          <div className="space-y-4">
            {restroomReviews.length === 0 ? (
              <div className="text-center py-8 text-text-secondary">
                <MessageCircle className="w-12 h-12 mx-auto mb-3 opacity-50" />
                <p>No reviews yet. Be the first to review this restroom!</p>
              </div>
            ) : (
              restroomReviews.map((review) => {
                const user = getUserById(review.userId);
                return (
                  <div key={review.reviewId} className="border border-gray-200 rounded-lg p-4">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center">
                          <span className="text-sm font-medium text-text-primary">
                            {user.username.charAt(0).toUpperCase()}
                          </span>
                        </div>
                        <div>
                          <div className="font-medium text-text-primary">{user.username}</div>
                          <div className="flex items-center gap-2 text-sm text-text-secondary">
                            <Clock className="w-3 h-3" />
                            {formatDate(review.submittedAt)}
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-1">
                        <Star className={`w-4 h-4 ${getRatingColor(review.rating)}`} fill="currentColor" />
                        <span className={`font-medium ${getRatingColor(review.rating)}`}>
                          {review.rating}.0
                        </span>
                      </div>
                    </div>
                    {review.comment && (
                      <p className="text-text-primary leading-relaxed">{review.comment}</p>
                    )}
                  </div>
                );
              })
            )}
          </div>
        </div>

        {showReviewForm && (
          <ReviewForm
            restroom={restroom}
            onSubmit={handleReviewSubmit}
            onClose={() => setShowReviewForm(false)}
          />
        )}
      </div>
    </div>
  );
};

export default RestroomDetail;