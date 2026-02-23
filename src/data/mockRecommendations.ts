import { Recommendation } from '../types';

export const mockRecommendations: Record<string, Recommendation[]> = {
  Seattle: [
    { id: 'sea-1', name: 'Pike Place Chowder', type: 'Dining', address: '1530 Post Alley', distanceFromHotel: 5, rating: 4.8, description: 'Award-winning clam chowder' },
    { id: 'sea-2', name: 'Space Needle', type: 'Outdoor Activities', address: '400 Broad St', distanceFromHotel: 10, rating: 4.5, description: 'Iconic observation tower' },
    { id: 'sea-3', name: 'Museum of Pop Culture', type: 'Museums/Culture', address: '325 5th Ave N', distanceFromHotel: 12, rating: 4.6, description: 'Contemporary culture museum' },
    { id: 'sea-4', name: 'Pike Place Market', type: 'Shopping', address: '85 Pike St', distanceFromHotel: 6, rating: 4.7, description: 'Historic farmers market' },
    { id: 'sea-5', name: 'The Pink Door', type: 'Dining', address: '1919 Post Alley', distanceFromHotel: 7, rating: 4.6, description: 'Italian restaurant with cabaret' },
    { id: 'sea-6', name: 'Seattle Aquarium', type: 'Family-Friendly', address: '1483 Alaskan Way', distanceFromHotel: 8, rating: 4.4, description: 'Marine life exhibits' },
    { id: 'sea-7', name: 'Belltown Pub', type: 'Nightlife', address: '2322 1st Ave', distanceFromHotel: 15, rating: 4.3, description: 'Local craft beer bar' },
    { id: 'sea-8', name: 'Kerry Park', type: 'Outdoor Activities', address: '211 W Highland Dr', distanceFromHotel: 18, rating: 4.9, description: 'Best city views' },
  ],
  'San Francisco': [
    { id: 'sf-1', name: 'Tartine Bakery', type: 'Dining', address: '600 Guerrero St', distanceFromHotel: 8, rating: 4.7, description: 'Artisan bakery and cafe' },
    { id: 'sf-2', name: 'Golden Gate Bridge', type: 'Outdoor Activities', address: 'Golden Gate Bridge', distanceFromHotel: 25, rating: 4.9, description: 'Iconic suspension bridge' },
    { id: 'sf-3', name: 'SFMOMA', type: 'Museums/Culture', address: '151 3rd St', distanceFromHotel: 5, rating: 4.6, description: 'Modern art museum' },
    { id: 'sf-4', name: 'Union Square', type: 'Shopping', address: 'Union Square', distanceFromHotel: 3, rating: 4.5, description: 'Premier shopping district' },
    { id: 'sf-5', name: 'Fisherman\'s Wharf', type: 'Family-Friendly', address: 'Jefferson St', distanceFromHotel: 12, rating: 4.4, description: 'Waterfront attractions' },
    { id: 'sf-6', name: 'The Tonga Room', type: 'Nightlife', address: '950 Mason St', distanceFromHotel: 6, rating: 4.3, description: 'Tiki bar with live music' },
    { id: 'sf-7', name: 'Alcatraz Island', type: 'Museums/Culture', address: 'Alcatraz Island', distanceFromHotel: 15, rating: 4.8, description: 'Historic prison tour' },
    { id: 'sf-8', name: 'Ferry Building', type: 'Dining', address: '1 Ferry Building', distanceFromHotel: 7, rating: 4.6, description: 'Gourmet food marketplace' },
  ],
  Chicago: [
    { id: 'chi-1', name: 'Lou Malnati\'s', type: 'Dining', address: '439 N Wells St', distanceFromHotel: 6, rating: 4.7, description: 'Deep dish pizza' },
    { id: 'chi-2', name: 'Millennium Park', type: 'Outdoor Activities', address: '201 E Randolph St', distanceFromHotel: 4, rating: 4.8, description: 'Cloud Gate sculpture' },
    { id: 'chi-3', name: 'Art Institute of Chicago', type: 'Museums/Culture', address: '111 S Michigan Ave', distanceFromHotel: 5, rating: 4.9, description: 'World-class art museum' },
    { id: 'chi-4', name: 'Magnificent Mile', type: 'Shopping', address: 'N Michigan Ave', distanceFromHotel: 8, rating: 4.6, description: 'Upscale shopping street' },
    { id: 'chi-5', name: 'Navy Pier', type: 'Family-Friendly', address: '600 E Grand Ave', distanceFromHotel: 10, rating: 4.5, description: 'Entertainment pier' },
    { id: 'chi-6', name: 'The Violet Hour', type: 'Nightlife', address: '1520 N Damen Ave', distanceFromHotel: 20, rating: 4.7, description: 'Craft cocktail bar' },
    { id: 'chi-7', name: 'Shedd Aquarium', type: 'Family-Friendly', address: '1200 S DuSable Lake Shore Dr', distanceFromHotel: 12, rating: 4.6, description: 'Indoor aquarium' },
    { id: 'chi-8', name: 'Girl & The Goat', type: 'Dining', address: '809 W Randolph St', distanceFromHotel: 9, rating: 4.8, description: 'Contemporary American' },
  ],
  'New York': [
    { id: 'ny-1', name: 'Katz\'s Delicatessen', type: 'Dining', address: '205 E Houston St', distanceFromHotel: 7, rating: 4.6, description: 'Classic NYC deli' },
    { id: 'ny-2', name: 'Central Park', type: 'Outdoor Activities', address: 'Central Park', distanceFromHotel: 10, rating: 4.9, description: 'Urban park oasis' },
    { id: 'ny-3', name: 'Metropolitan Museum', type: 'Museums/Culture', address: '1000 5th Ave', distanceFromHotel: 12, rating: 4.8, description: 'World-renowned art museum' },
    { id: 'ny-4', name: 'Times Square', type: 'Shopping', address: 'Times Square', distanceFromHotel: 5, rating: 4.4, description: 'Iconic shopping district' },
    { id: 'ny-5', name: 'American Museum of Natural History', type: 'Family-Friendly', address: 'Central Park West', distanceFromHotel: 14, rating: 4.8, description: 'Natural history exhibits' },
    { id: 'ny-6', name: 'The Dead Rabbit', type: 'Nightlife', address: '30 Water St', distanceFromHotel: 18, rating: 4.7, description: 'Award-winning cocktail bar' },
    { id: 'ny-7', name: 'Brooklyn Bridge', type: 'Outdoor Activities', address: 'Brooklyn Bridge', distanceFromHotel: 16, rating: 4.8, description: 'Historic bridge walk' },
    { id: 'ny-8', name: 'Chelsea Market', type: 'Dining', address: '75 9th Ave', distanceFromHotel: 8, rating: 4.6, description: 'Food hall and market' },
  ],
};
