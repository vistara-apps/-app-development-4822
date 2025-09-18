// Mock data following the specified data model

export const mockUser = {
  userId: 1,
  username: "RestoomExplorer",
  profilePictureUrl: "https://via.placeholder.com/150",
  contributionPoints: 85
};

export const mockRestrooms = [
  {
    restroomId: 1,
    latitude: 48.8606,
    longitude: 2.3376,
    name: "Louvre Museum Restroom",
    address: "Rue de Rivoli, 75001 Paris, France",
    averageRating: 4.2,
    photoCount: 8,
    reviewCount: 24,
    cleanlinessScore: 8,
    amenities: ["accessibility", "changingTable", "wifi"],
    photos: [
      {
        photoId: 1,
        restroomId: 1,
        userId: 1,
        imageUrl: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=400&h=300&fit=crop",
        uploadedAt: "2024-01-15T10:30:00Z"
      },
      {
        photoId: 2,
        restroomId: 1,
        userId: 2,
        imageUrl: "https://images.unsplash.com/photo-1620626011761-996317b8d101?w=400&h=300&fit=crop",
        uploadedAt: "2024-01-14T14:20:00Z"
      }
    ],
    reviews: [
      {
        reviewId: 1,
        restroomId: 1,
        userId: 1,
        username: "CleanFreak",
        rating: 4,
        comment: "Very clean and well-maintained. Great accessibility features.",
        submittedAt: "2024-01-15T09:15:00Z",
        status: "approved"
      },
      {
        reviewId: 2,
        restroomId: 1,
        userId: 2,
        username: "ParisVisitor",
        rating: 5,
        comment: "Excellent facilities, perfect for families with children.",
        submittedAt: "2024-01-14T16:45:00Z",
        status: "approved"
      }
    ]
  },
  {
    restroomId: 2,
    latitude: 48.8529,
    longitude: 2.3499,
    name: "Notre-Dame Public Restroom",
    address: "Place Jean XXIII, 75004 Paris, France",
    averageRating: 3.8,
    photoCount: 5,
    reviewCount: 18,
    cleanlinessScore: 7,
    amenities: ["accessibility", "24h"],
    photos: [
      {
        photoId: 3,
        restroomId: 2,
        userId: 3,
        imageUrl: "https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=400&h=300&fit=crop",
        uploadedAt: "2024-01-13T11:00:00Z"
      }
    ],
    reviews: [
      {
        reviewId: 3,
        restroomId: 2,
        userId: 3,
        username: "TouristGuide",
        rating: 4,
        comment: "Available 24/7 which is great. Could be cleaner though.",
        submittedAt: "2024-01-13T12:30:00Z",
        status: "approved"
      }
    ]
  },
  {
    restroomId: 3,
    latitude: 48.8738,
    longitude: 2.2950,
    name: "Arc de Triomphe Facilities",
    address: "Place Charles de Gaulle, 75008 Paris, France",
    averageRating: 4.5,
    photoCount: 12,
    reviewCount: 31,
    cleanlinessScore: 9,
    amenities: ["accessibility", "changingTable", "wifi", "24h"],
    photos: [
      {
        photoId: 4,
        restroomId: 3,
        userId: 4,
        imageUrl: "https://images.unsplash.com/photo-1563453392212-326f5e854473?w=400&h=300&fit=crop",
        uploadedAt: "2024-01-12T15:20:00Z"
      },
      {
        photoId: 5,
        restroomId: 3,
        userId: 5,
        imageUrl: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=400&h=300&fit=crop",
        uploadedAt: "2024-01-11T09:45:00Z"
      }
    ],
    reviews: [
      {
        reviewId: 4,
        restroomId: 3,
        userId: 4,
        username: "FamilyTraveler",
        rating: 5,
        comment: "Absolutely perfect! Clean, spacious, and has everything you need.",
        submittedAt: "2024-01-12T16:00:00Z",
        status: "approved"
      },
      {
        reviewId: 5,
        restroomId: 3,
        userId: 5,
        username: "AccessibilityAdvocate",
        rating: 4,
        comment: "Great accessibility features, well-designed for wheelchair users.",
        submittedAt: "2024-01-11T10:15:00Z",
        status: "approved"
      }
    ]
  },
  {
    restroomId: 4,
    latitude: 48.8566,
    longitude: 2.3522,
    name: "Châtelet Metro Station",
    address: "1 Place du Châtelet, 75001 Paris, France",
    averageRating: 3.2,
    photoCount: 3,
    reviewCount: 12,
    cleanlinessScore: 6,
    amenities: ["accessibility"],
    photos: [
      {
        photoId: 6,
        restroomId: 4,
        userId: 6,
        imageUrl: "https://images.unsplash.com/photo-1581833971358-2c8b550f87b3?w=400&h=300&fit=crop",
        uploadedAt: "2024-01-10T13:30:00Z"
      }
    ],
    reviews: [
      {
        reviewId: 6,
        restroomId: 4,
        userId: 6,
        username: "MetroUser",
        rating: 3,
        comment: "Basic facilities, could use better maintenance.",
        submittedAt: "2024-01-10T14:00:00Z",
        status: "approved"
      }
    ]
  },
  {
    restroomId: 5,
    latitude: 48.8584,
    longitude: 2.2945,
    name: "Eiffel Tower Public WC",
    address: "Champ de Mars, 75007 Paris, France",
    averageRating: 4.0,
    photoCount: 15,
    reviewCount: 45,
    cleanlinessScore: 8,
    amenities: ["accessibility", "changingTable"],
    photos: [
      {
        photoId: 7,
        restroomId: 5,
        userId: 7,
        imageUrl: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400&h=300&fit=crop",
        uploadedAt: "2024-01-09T16:45:00Z"
      },
      {
        photoId: 8,
        restroomId: 5,
        userId: 8,
        imageUrl: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=400&h=300&fit=crop",
        uploadedAt: "2024-01-08T11:20:00Z"
      }
    ],
    reviews: [
      {
        reviewId: 7,
        restroomId: 5,
        userId: 7,
        username: "EiffelFan",
        rating: 4,
        comment: "Clean and convenient location near the tower. Gets busy during peak hours.",
        submittedAt: "2024-01-09T17:30:00Z",
        status: "approved"
      },
      {
        reviewId: 8,
        restroomId: 5,
        userId: 8,
        username: "PhotoEnthusiast",
        rating: 4,
        comment: "Good facilities for families. Changing table was very useful!",
        submittedAt: "2024-01-08T12:00:00Z",
        status: "approved"
      }
    ]
  }
];