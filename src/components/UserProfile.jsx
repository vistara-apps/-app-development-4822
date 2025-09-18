import React from 'react';
import { X, Award, Star, Camera, Trophy } from 'lucide-react';

const UserProfile = ({ user, onClose }) => {
  const badges = [
    { id: 1, name: 'First Review', icon: Star, earned: true, description: 'Submitted your first review' },
    { id: 2, name: 'Photo Contributor', icon: Camera, earned: true, description: 'Uploaded 5 photos' },
    { id: 3, name: 'Top Reviewer', icon: Trophy, earned: user.contributionPoints >= 100, description: 'Earned 100+ points' },
    { id: 4, name: 'Explorer', icon: Award, earned: false, description: 'Reviewed 25+ locations' },
  ];

  const getPointsLevel = (points) => {
    if (points >= 500) return 'Expert';
    if (points >= 200) return 'Advanced';
    if (points >= 50) return 'Contributor';
    return 'Beginner';
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-4">
      <div className="fixed inset-0 bg-black bg-opacity-50" onClick={onClose} />
      
      <div className="relative bg-surface rounded-t-lg sm:rounded-lg shadow-card w-full max-w-lg max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-surface p-4 border-b border-gray-200 flex items-center justify-between rounded-t-lg">
          <h2 className="text-xl font-bold text-text-primary">Profile</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        
        <div className="p-4 space-y-6">
          <div className="text-center">
            <div className="w-20 h-20 bg-gradient-to-r from-primary to-accent rounded-full mx-auto mb-4 flex items-center justify-center">
              <span className="text-2xl font-bold text-white">
                {user.username.charAt(0).toUpperCase()}
              </span>
            </div>
            <h3 className="text-xl font-bold text-text-primary">{user.username}</h3>
            <div className="flex items-center justify-center space-x-2 mt-2">
              <span className="px-3 py-1 bg-accent text-white rounded-full text-sm font-medium">
                {getPointsLevel(user.contributionPoints)}
              </span>
              <span className="text-accent font-bold">{user.contributionPoints} points</span>
            </div>
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div className="text-center p-4 bg-gray-50 rounded-lg">
              <div className="text-2xl font-bold text-primary">12</div>
              <div className="text-sm text-text-secondary">Reviews</div>
            </div>
            <div className="text-center p-4 bg-gray-50 rounded-lg">
              <div className="text-2xl font-bold text-primary">8</div>
              <div className="text-sm text-text-secondary">Photos</div>
            </div>
          </div>
          
          <div>
            <h4 className="font-semibold text-text-primary mb-3">Badges & Achievements</h4>
            <div className="grid grid-cols-2 gap-3">
              {badges.map((badge) => {
                const IconComponent = badge.icon;
                return (
                  <div
                    key={badge.id}
                    className={`p-3 rounded-lg border-2 transition-all ${
                      badge.earned
                        ? 'border-accent bg-accent/10'
                        : 'border-gray-200 bg-gray-50 opacity-60'
                    }`}
                  >
                    <div className="text-center">
                      <IconComponent
                        className={`w-8 h-8 mx-auto mb-2 ${
                          badge.earned ? 'text-accent' : 'text-gray-400'
                        }`}
                      />
                      <div className={`font-medium text-sm ${
                        badge.earned ? 'text-text-primary' : 'text-gray-400'
                      }`}>
                        {badge.name}
                      </div>
                      <div className="text-xs text-text-secondary mt-1">
                        {badge.description}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
          
          <div>
            <h4 className="font-semibold text-text-primary mb-3">Progress to Next Level</h4>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>Current: {getPointsLevel(user.contributionPoints)}</span>
                <span>Next: {user.contributionPoints < 50 ? 'Contributor' : user.contributionPoints < 200 ? 'Advanced' : 'Expert'}</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div
                  className="bg-gradient-to-r from-primary to-accent h-2 rounded-full transition-all duration-500"
                  style={{
                    width: `${Math.min(
                      100,
                      ((user.contributionPoints % (user.contributionPoints < 50 ? 50 : user.contributionPoints < 200 ? 200 : 500)) /
                        (user.contributionPoints < 50 ? 50 : user.contributionPoints < 200 ? 200 : 500)) *
                        100
                    )}%`
                  }}
                />
              </div>
              <div className="text-xs text-text-secondary">
                {user.contributionPoints < 50
                  ? `${50 - user.contributionPoints} points to Contributor`
                  : user.contributionPoints < 200
                  ? `${200 - user.contributionPoints} points to Advanced`
                  : user.contributionPoints < 500
                  ? `${500 - user.contributionPoints} points to Expert`
                  : 'Maximum level reached!'}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserProfile;