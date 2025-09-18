import React from 'react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { MapPin, User, Menu } from 'lucide-react';

const Header = ({ onMenuToggle, onProfileToggle, currentUser }) => {
  return (
    <header className="bg-surface shadow-sm border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-3">
            <button
              onClick={onMenuToggle}
              className="lg:hidden text-text-secondary hover:text-text-primary transition-colors"
            >
              <Menu className="w-6 h-6" />
            </button>
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <MapPin className="w-5 h-5 text-white" />
              </div>
              <h1 className="text-xl font-bold text-text-primary">Louvre</h1>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <ConnectButton />
            {currentUser && (
              <button
                onClick={onProfileToggle}
                className="flex items-center gap-2 text-text-secondary hover:text-text-primary transition-colors"
              >
                <User className="w-5 h-5" />
                <span className="hidden sm:inline text-sm font-medium">
                  {currentUser.username}
                </span>
              </button>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;