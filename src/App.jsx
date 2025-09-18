import React, { useState } from 'react';
import Header from './components/Header';
import MapContainer from './components/MapContainer';
import RestroomDetails from './components/RestroomDetails';
import ReviewForm from './components/ReviewForm';
import UserProfile from './components/UserProfile';
import { mockRestrooms, mockUser } from './data/mockData';

function App() {
  const [selectedRestroom, setSelectedRestroom] = useState(null);
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [showUserProfile, setShowUserProfile] = useState(false);
  const [user, setUser] = useState(mockUser);
  const [restrooms, setRestrooms] = useState(mockRestrooms);

  const handleRestroomSelect = (restroom) => {
    setSelectedRestroom(restroom);
    setShowReviewForm(false);
  };

  const handleAddReview = () => {
    setShowReviewForm(true);
  };

  const handleSubmitReview = (reviewData) => {
    // Add review to selected restroom
    const updatedRestrooms = restrooms.map(restroom => {
      if (restroom.restroomId === selectedRestroom.restroomId) {
        const newReview = {
          reviewId: Date.now(),
          restroomId: restroom.restroomId,
          userId: user.userId,
          username: user.username,
          rating: reviewData.rating,
          comment: reviewData.comment,
          submittedAt: new Date().toISOString(),
          status: 'approved'
        };
        
        const updatedReviews = [...restroom.reviews, newReview];
        const newAverageRating = updatedReviews.reduce((sum, review) => sum + review.rating, 0) / updatedReviews.length;
        
        return {
          ...restroom,
          reviews: updatedReviews,
          averageRating: newAverageRating,
          reviewCount: updatedReviews.length
        };
      }
      return restroom;
    });

    // Update user points
    const updatedUser = {
      ...user,
      contributionPoints: user.contributionPoints + 10
    };

    setRestrooms(updatedRestrooms);
    setUser(updatedUser);
    setSelectedRestroom(updatedRestrooms.find(r => r.restroomId === selectedRestroom.restroomId));
    setShowReviewForm(false);
  };

  const handleCloseDetails = () => {
    setSelectedRestroom(null);
    setShowReviewForm(false);
  };

  return (
    <div className="min-h-screen bg-bg">
      <Header 
        user={user} 
        onProfileClick={() => setShowUserProfile(true)}
      />
      
      <main className="relative h-screen pt-16">
        <MapContainer 
          restrooms={restrooms}
          onRestroomSelect={handleRestroomSelect}
          selectedRestroom={selectedRestroom}
        />
        
        {selectedRestroom && !showReviewForm && (
          <RestroomDetails
            restroom={selectedRestroom}
            onClose={handleCloseDetails}
            onAddReview={handleAddReview}
          />
        )}
        
        {showReviewForm && (
          <ReviewForm
            restroom={selectedRestroom}
            onSubmit={handleSubmitReview}
            onClose={() => setShowReviewForm(false)}
          />
        )}
        
        {showUserProfile && (
          <UserProfile
            user={user}
            onClose={() => setShowUserProfile(false)}
          />
        )}
      </main>
    </div>
  );
}

export default App;