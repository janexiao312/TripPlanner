// Core type definitions for Trip Planner

export type TripType = 'Business' | 'Group Leisure' | 'Family Leisure' | 'Alone Leisure';
export type LuggageType = 'Carry-on' | 'Checked';
export type ActivityType = 
  | 'Dining' 
  | 'Museums/Culture' 
  | 'Outdoor Activities' 
  | 'Shopping' 
  | 'Nightlife' 
  | 'Family-Friendly';
export type DistanceType = 'Walking' | 'Driving';
export type CategoryName = 
  | 'Clothing' 
  | 'Toiletries' 
  | 'Electronics' 
  | 'Documents' 
  | 'Medications' 
  | 'Accessories';

export interface DailyForecast {
  date: Date;
  tempHigh: number;
  tempLow: number;
  conditions: string;
  precipitation: number;
  windSpeed: number;
}

export interface PackingItem {
  id: string;
  name: string;
  quantity: number;
  checked: boolean;
  reason?: string;
}

export interface PackingCategory {
  name: CategoryName;
  items: PackingItem[];
}

export interface PackingList {
  categories: PackingCategory[];
}

export interface Recommendation {
  id: string;
  name: string;
  type: ActivityType;
  address: string;
  distanceFromHotel: number;
  rating: number;
  description: string;
}

export interface TripData {
  destination: string;
  hotelAddress: string;
  departureDate: Date;
  returnDate: Date;
  tripType: TripType;
  luggageType: LuggageType;
  activityPreferences: ActivityType[];
  distancePreference: DistanceType;
  weatherForecast: DailyForecast[];
  packingList: PackingList;
  recommendations: Recommendation[];
  createdAt: Date;
  lastModified: Date;
}
