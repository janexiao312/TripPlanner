import axios from 'axios';
import { DailyForecast } from '../types';

const API_KEY = 'b149c2995b01c3e5c7bd8bef4a16f88b'; // key updated
const BASE_URL = 'https://api.openweathermap.org/data/2.5/forecast';

export class WeatherService {
  async getForecast(
    city: string,
    startDate: Date,
    endDate: Date
  ): Promise<DailyForecast[]> {
    try {
      const response = await axios.get(BASE_URL, {
        params: {
          q: city,
          appid: API_KEY,
          units: 'imperial',
        },
      });

      return this.parseForecastData(response.data, startDate, endDate);
    } catch (error) {
      if (axios.isAxiosError(error)) {
        throw new Error(`Weather API error: ${error.message}`);
      }
      throw error;
    }
  }

  private parseForecastData(
    data: any,
    startDate: Date,
    endDate: Date
  ): DailyForecast[] {
    const dailyForecasts: Map<string, DailyForecast> = new Map();

    data.list.forEach((item: any) => {
      const date = new Date(item.dt * 1000);
      const dateKey = date.toISOString().split('T')[0];

      if (date >= startDate && date <= endDate) {
        const existing = dailyForecasts.get(dateKey);
        const temp = item.main.temp;
        const conditions = item.weather[0].main;
        const precipitation = item.pop * 100;
        const windSpeed = item.wind.speed;

        if (!existing) {
          dailyForecasts.set(dateKey, {
            date: new Date(dateKey),
            tempHigh: temp,
            tempLow: temp,
            conditions,
            precipitation,
            windSpeed,
          });
        } else {
          existing.tempHigh = Math.max(existing.tempHigh, temp);
          existing.tempLow = Math.min(existing.tempLow, temp);
        }
      }
    });

    return Array.from(dailyForecasts.values()).sort(
      (a, b) => a.date.getTime() - b.date.getTime()
    );
  }
}

export default new WeatherService();
