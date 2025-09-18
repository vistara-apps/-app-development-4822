import React, { useState, useEffect } from 'react';
import { mockRestrooms, mockUsers } from './data/mockData';
import Header from './components/Header';
import MapContainer from './components/MapContainer';
import RestroomCard from './components/RestroomCard';
import RestroomDetail from './components/RestroomDetail';
import UserInfo from './components/UserInfo';
import PremiumModal from './components/PremiumModal';
import { MapPin, List, Filter, Search } from 'lucide-react';

function App() {
  const [selectedRestroom, setSelectedRestroom] = useState(null);
  const [showDetail, setShowDetail] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const [showPremiumModal, setShowPremiumModal] = useState(false);
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  const [userLocation, setUserLocation] = useState(null);
  const [currentUser] = useState(mockUsers[0]); // Simulate logged in user
  const [viewMode, setViewMode] = useState('map'); // 'map' or 'list'
  const [searchQuery, setSearchQuery] = useState('');
  const [restrooms, setRestrooms] = useState(mockRestrooms);

  useEffect(() => {
    // Get user's location
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setUserLocation([position.coords.latitude, position.coords.longitude]);
        },
        (error) => {
          console.error('Error getting location:', error);
          // Default to NYC coordinates
          setUserLocation([40.7589, -73.9851]);
        }
      );
    }
  }, []);

  const handleRestroomSelect = (restroom) => {
    setSelectedRestroom(restroom);
    setShowDetail(true);
  };

  const handleReviewSubmit = async (review) => {
    // In a real app, this would submit to an API
    console.log('Submitting review:', review);
    
    // Update local state to simulate the review being added
    setRestrooms(prev => 
      prev.map(restroom => 
        restroom.restroomId === review.restroomId
          ? {
              ...restroom,
              reviewCount: restroom.reviewCount + 1,
              averageRating: ((restroom.averageRating * restroom.reviewCount) + review.rating) / (restroom.reviewCount + 1)
            }
          : restroom
      )
    );
  };

  const filteredRestrooms = restrooms.filter(restroom =>
    restroom.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    restroom.address.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-bg">
      <Header
        onMenuToggle={() => setShowMobileMenu(!showMobileMenu)}
        onProfileToggle={() => setShowProfile(!showProfile)}
        currentUser={currentUser}
      />

      <div className="flex h-[calc(100vh-4rem)]">
        {/* Sidebar */}
        <div className={`
          fixed lg:relative inset-y-0 left-0 z-30 w-80 bg-surface border-r border-gray-200 transform transition-transform duration-300 ease-in-out
          ${showMobileMenu ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        `}>
          <div className="flex flex-col h-full">
            {/* Search and filters */}
            <div className="p-4 border-b border-gray-200">
              <div className="relative mb-4">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-text-secondary w-4 h-4" />
                <input
                  type="text"
                  placeholder="Search restrooms..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                />
              </div>
              
              <div className="flex gap-2">
                <button
                  onClick={() => setViewMode('map')}
                  className={`flex-1 py-2 px-3 rounded-lg text-sm font-medium transition-colors ${
                    viewMode === 'map'
                      ? 'bg-primary text-white'
                      : 'bg-gray-100 text-text-secondary hover:bg-gray-200'
                  }`}
                >
                  <MapPin className="w-4 h-4 inline mr-1" />
                  Map
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`flex-1 py-2 px-3 rounded-lg text-sm font-medium transition-colors ${
                    viewMode === 'list'
                      ? 'bg-primary text-white'
                      : 'bg-gray-100 text-text-secondary hover:bg-gray-200'
                  }`}
                >
                  <List className="w-4 h-4 inline mr-1" />
                  List
                </button>
                <button className="py-2 px-3 bg-gray-100 text-text-secondary rounded-lg hover:bg-gray-200 transition-colors">
                  <Filter className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Restroom list */}
            <div className="flex-1 overflow-y-auto p-4">
              <div className="space-y-4">
                {filteredRestrooms.map((restroom) => (
                  <RestroomCard
                    key={restroom.restroomId}
                    restroom={restroom}
                    onSelect={handleRestroomSelect}
                  />
                ))}
              </div>
            </div>

            {/* User profile section */}
            {showProfile && currentUser && (
              <div className="border-t border-gray-200 p-4">
                <UserInfo
                  user={currentUser}
                  onUpgrade={() => setShowPremiumModal(true)}
                />
              </div>
            )}
          </div>
        </div>

        {/* Mobile menu overlay */}
        {showMobileMenu && (
          <div
            className="fixed inset-0 bg-black bg-opacity-50 z-20 lg:hidden"
            onClick={() => setShowMobileMenu(false)}
          />
        )}

        {/* Main content */}
        <div className="flex-1 relative">
          {viewMode === 'map' ? (
            <MapContainer
              onRestroomSelect={handleRestroomSelect}
              selectedRestroom={selectedRestroom}
              userLocation={userLocation}
            />
          ) : (
            <div className="h-full overflow-y-auto p-4">
              <div className="max-w-4xl mx-auto space-y-4">
                {filteredRestrooms.map((restroom) => (
                  <RestroomCard
                    key={restroom.restroomId}
                    restroom={restroom}
                    onSelect={handleRestroomSelect}
                  />
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Modals */}
      {showDetail && selectedRestroom && (
        <RestroomDetail
          restroom={selectedRestroom}
          onClose={() => setShowDetail(false)}
          onReviewSubmit={handleReviewSubmit}
        />
      )}

      {showPremiumModal && (
        <PremiumModal onClose={() => setShowPremiumModal(false)} />
      )}
    </div>
  );
}

export default App;