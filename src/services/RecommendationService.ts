import { Recommendation, ActivityType, DistanceType } from '../types';
import { mockRecommendations } from '../data/mockRecommendations';

export class RecommendationService {
  getRecommendations(
    city: string,
    hotelAddress: string,
    activityPreferences: ActivityType[],
    distancePreference: DistanceType
  ): Recommendation[] {
    const cityData = mockRecommendations[city] || [];
    
    // Filter by distance
    const maxDistance = distancePreference === 'Walking' ? 20 : 30;
    let filtered = cityData.filter(rec => rec.distanceFromHotel <= maxDistance);
    
    // Filter by activity preferences
    filtered = filtered.filter(rec => 
      activityPreferences.includes(rec.type)
    );
    
    // Sort by distance (closest first), then by rating
    filtered.sort((a, b) => {
      if (a.distanceFromHotel !== b.distanceFromHotel) {
        return a.distanceFromHotel - b.distanceFromHotel;
      }
      return b.rating - a.rating;
    });
    
    // Return top 5
    return filtered.slice(0, 5);
  }
}

export default new RecommendationService();
