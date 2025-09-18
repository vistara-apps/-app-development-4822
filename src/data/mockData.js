export const mockRestrooms = [
  {
    restroomId: 1,
    latitude: 40.7589,
    longitude: -73.9851,
    name: "Central Park Restroom",
    address: "Central Park, New York, NY",
    averageRating: 4.2,
    photoCount: 12,
    reviewCount: 28,
    amenities: ['wheelchair', 'baby_changing', 'clean'],
    status: 'open'
  },
  {
    restroomId: 2,
    latitude: 40.7614,
    longitude: -73.9776,
    name: "Times Square Public Facility",
    address: "Times Square, New York, NY",
    averageRating: 3.8,
    photoCount: 8,
    reviewCount: 45,
    amenities: ['wheelchair', 'clean'],
    status: 'open'
  },
  {
    restroomId: 3,
    latitude: 40.7505,
    longitude: -73.9934,
    name: "Bryant Park Restroom",
    address: "Bryant Park, New York, NY",
    averageRating: 4.5,
    photoCount: 15,
    reviewCount: 32,
    amenities: ['wheelchair', 'baby_changing', 'clean', 'well_lit'],
    status: 'open'
  },
  {
    restroomId: 4,
    latitude: 40.7829,
    longitude: -73.9654,
    name: "Museum Mile Facility",
    address: "Upper East Side, New York, NY",
    averageRating: 3.9,
    photoCount: 6,
    reviewCount: 19,
    amenities: ['clean'],
    status: 'open'
  },
  {
    restroomId: 5,
    latitude: 40.7282,
    longitude: -74.0776,
    name: "Battery Park Restroom",
    address: "Battery Park, New York, NY",
    averageRating: 3.5,
    photoCount: 4,
    reviewCount: 22,
    amenities: ['wheelchair'],
    status: 'maintenance'
  }
];

export const mockReviews = [
  {
    reviewId: 1,
    restroomId: 1,
    userId: 1,
    rating: 4,
    comment: "Clean and well-maintained. Good lighting.",
    submittedAt: "2024-01-15T10:30:00Z",
    status: "approved"
  },
  {
    reviewId: 2,
    restroomId: 1,
    userId: 2,
    rating: 5,
    comment: "Excellent facilities with baby changing station.",
    submittedAt: "2024-01-14T14:20:00Z",
    status: "approved"
  },
  {
    reviewId: 3,
    restroomId: 2,
    userId: 3,
    rating: 3,
    comment: "Busy location but functional.",
    submittedAt: "2024-01-13T16:45:00Z",
    status: "approved"
  }
];

export const mockUsers = [
  {
    userId: 1,
    username: "RestoomExplorer",
    profilePictureUrl: "",
    contributionPoints: 145,
    reviewCount: 12,
    photoCount: 8
  },
  {
    userId: 2,
    username: "CleanSeeker",
    profilePictureUrl: "",
    contributionPoints: 230,
    reviewCount: 18,
    photoCount: 15
  },
  {
    userId: 3,
    username: "UrbanNavigator",
    profilePictureUrl: "",
    contributionPoints: 89,
    reviewCount: 7,
    photoCount: 4
  }
];

export const amenityIcons = {
  wheelchair: '♿',
  baby_changing: '👶',
  clean: '✨',
  well_lit: '💡',
  paper_towels: '🧻',
  soap: '🧼'
};

export const amenityLabels = {
  wheelchair: 'Wheelchair Accessible',
  baby_changing: 'Baby Changing Station',
  clean: 'Recently Cleaned',
  well_lit: 'Well Lit',
  paper_towels: 'Paper Towels Available',
  soap: 'Soap Dispenser'
};