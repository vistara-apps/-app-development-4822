import React from 'react';
import { User, Star, Camera, Award, Crown } from 'lucide-react';

const UserInfo = ({ user, onUpgrade }) => {
  const getBadgeLevel = (points) => {
    if (points >= 500) return { level: 'Expert', icon: Crown, color: 'text-yellow-500' };
    if (points >= 200) return { level: 'Contributor', icon: Award, color: 'text-blue-500' };
    if (points >= 50) return { level: 'Reviewer', icon: Star, color: 'text-green-500' };
    return { level: 'Newcomer', icon: User, color: 'text-gray-500' };
  };

  const badge = getBadgeLevel(user.contributionPoints);
  const BadgeIcon = badge.icon;

  const nextLevelPoints = user.contributionPoints >= 500 ? 500 : 
                         user.contributionPoints >= 200 ? 500 : 
                         user.contributionPoints >= 50 ? 200 : 50;
  
  const progress = Math.min((user.contributionPoints / nextLevelPoints) * 100, 100);

  return (
    <div className="bg-surface rounded-xl p-6 shadow-card">
      <div className="flex items-center gap-4 mb-6">
        <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center justify-center">
          {user.profilePictureUrl ? (
            <img
              src={user.profilePictureUrl}
              alt={user.username}
              className="w-full h-full rounded-full object-cover"
            />
          ) : (
            <User className="w-8 h-8 text-gray-500" />
          )}
        </div>
        <div className="flex-1">
          <h2 className="text-xl font-bold text-text-primary">{user.username}</h2>
          <div className="flex items-center gap-2 mt-1">
            <BadgeIcon className={`w-4 h-4 ${badge.color}`} />
            <span className={`text-sm font-medium ${badge.color}`}>{badge.level}</span>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
          <div className="flex items-center gap-2">
            <Star className="w-5 h-5 text-yellow-500" />
            <span className="text-sm font-medium text-text-primary">Contribution Points</span>
          </div>
          <span className="text-lg font-bold text-primary">{user.contributionPoints}</span>
        </div>

        {user.contributionPoints < 500 && (
          <div>
            <div className="flex justify-between text-sm mb-2">
              <span className="text-text-secondary">Progress to next level</span>
              <span className="text-text-primary font-medium">
                {user.contributionPoints} / {nextLevelPoints}
              </span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className="bg-accent rounded-full h-2 transition-all duration-300"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        )}

        <div className="grid grid-cols-2 gap-4">
          <div className="text-center p-3 bg-gray-50 rounded-lg">
            <div className="flex items-center justify-center gap-1 mb-1">
              <Star className="w-4 h-4 text-blue-500" />
              <span className="text-sm text-text-secondary">Reviews</span>
            </div>
            <span className="text-lg font-bold text-text-primary">{user.reviewCount}</span>
          </div>
          <div className="text-center p-3 bg-gray-50 rounded-lg">
            <div className="flex items-center justify-center gap-1 mb-1">
              <Camera className="w-4 h-4 text-green-500" />
              <span className="text-sm text-text-secondary">Photos</span>
            </div>
            <span className="text-lg font-bold text-text-primary">{user.photoCount}</span>
          </div>
        </div>

        <button
          onClick={onUpgrade}
          className="w-full py-3 px-4 bg-gradient-to-r from-accent to-primary text-white rounded-lg font-medium hover:opacity-90 transition-opacity"
        >
          Upgrade to Premium
        </button>
      </div>
    </div>
  );
};

export default UserInfo;