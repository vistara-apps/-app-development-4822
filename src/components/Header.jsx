import React from 'react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { User, MapPin } from 'lucide-react';

const Header = ({ user, onProfileClick }) => {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-surface shadow-card border-b border-gray-200">
      <div className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <MapPin className="w-8 h-8 text-primary" />
          <h1 className="text-2xl font-bold text-text-primary">Louvre</h1>
        </div>
        
        <div className="flex items-center space-x-4">
          <button
            onClick={onProfileClick}
            className="flex items-center space-x-2 px-3 py-2 rounded-lg bg-gray-100 hover:bg-gray-200 transition-colors"
          >
            <User className="w-5 h-5 text-text-secondary" />
            <span className="text-sm font-medium text-text-primary">{user.username}</span>
            <span className="text-xs bg-accent text-white px-2 py-1 rounded-full">
              {user.contributionPoints}pts
            </span>
          </button>
          
          <ConnectButton />
        </div>
      </div>
    </header>
  );
};

export default Header;