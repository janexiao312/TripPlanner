import React from 'react';
import { View, Text, ScrollView } from 'react-native';
import { DailyForecast } from '../../types';

interface Props {
  forecast: DailyForecast[];
}

const WeatherDisplay: React.FC<Props> = ({ forecast }) => {
  return (
    <View className="bg-blue-50 px-6 py-4">
      <Text className="text-sm font-semibold text-gray-700 mb-3">Weather Forecast</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        {forecast.map((day, index) => (
          <View
            key={index}
            className="bg-white rounded-lg p-4 mr-3 min-w-[120px]"
          >
            <Text className="text-xs text-gray-600 mb-1">
              {day.date.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}
            </Text>
            <Text className="text-2xl font-bold text-gray-800 mb-1">
              {Math.round(day.tempHigh)}°
            </Text>
            <Text className="text-sm text-gray-600 mb-2">
              Low: {Math.round(day.tempLow)}°
            </Text>
            <Text className="text-sm text-gray-700 font-medium">{day.conditions}</Text>
            {day.precipitation > 30 && (
              <Text className="text-xs text-blue-600 mt-1">
                Rain: {Math.round(day.precipitation)}%
              </Text>
            )}
          </View>
        ))}
      </ScrollView>
    </View>
  );
};

export default WeatherDisplay;
