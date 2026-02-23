import AsyncStorage from '@react-native-async-storage/async-storage';
import { TripData, PackingList } from '../types';

const TRIP_DATA_KEY = '@trip_planner:trip_data';

export class StorageService {
  async saveTripData(tripData: TripData): Promise<void> {
    try {
      const jsonValue = JSON.stringify(tripData);
      await AsyncStorage.setItem(TRIP_DATA_KEY, jsonValue);
    } catch (error) {
      throw new Error(`Failed to save trip data: ${error}`);
    }
  }

  async getTripData(): Promise<TripData | null> {
    try {
      const jsonValue = await AsyncStorage.getItem(TRIP_DATA_KEY);
      if (jsonValue === null) {
        return null;
      }
      const data = JSON.parse(jsonValue);
      // Convert date strings back to Date objects
      data.departureDate = new Date(data.departureDate);
      data.returnDate = new Date(data.returnDate);
      data.createdAt = new Date(data.createdAt);
      data.lastModified = new Date(data.lastModified);
      data.weatherForecast = data.weatherForecast.map((f: any) => ({
        ...f,
        date: new Date(f.date),
      }));
      return data;
    } catch (error) {
      throw new Error(`Failed to retrieve trip data: ${error}`);
    }
  }

  async updatePackingList(packingList: PackingList): Promise<void> {
    try {
      const tripData = await this.getTripData();
      if (tripData) {
        tripData.packingList = packingList;
        tripData.lastModified = new Date();
        await this.saveTripData(tripData);
      }
    } catch (error) {
      throw new Error(`Failed to update packing list: ${error}`);
    }
  }

  async clearTripData(): Promise<void> {
    try {
      await AsyncStorage.removeItem(TRIP_DATA_KEY);
    } catch (error) {
      throw new Error(`Failed to clear trip data: ${error}`);
    }
  }
}

export default new StorageService();
