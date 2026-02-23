import React from 'react';
import { View, Text } from 'react-native';
import { Recommendation } from '../../types';

interface Props {
  recommendations: Recommendation[];
}

const RecommendationsTab: React.FC<Props> = ({ recommendations }) => {
  if (recommendations.length === 0) {
    return (
      <View className="p-6">
        <Text className="text-center text-gray-600">
          No recommendations found for your preferences.
        </Text>
      </View>
    );
  }

  return (
    <View className="p-6">
      <Text className="text-lg font-bold text-gray-800 mb-4">
        Top Recommendations Near Your Hotel
      </Text>
      {recommendations.map((rec) => (
        <View
          key={rec.id}
          className="bg-white border border-gray-200 rounded-lg p-4 mb-4 shadow-sm"
        >
          <View className="flex-row justify-between items-start mb-2">
            <Text className="text-lg font-semibold text-gray-800 flex-1">
              {rec.name}
            </Text>
            <View className="bg-blue-100 px-2 py-1 rounded">
              <Text className="text-xs font-semibold text-blue-700">
                ⭐ {rec.rating}
              </Text>
            </View>
          </View>
          
          <View className="flex-row items-center mb-2">
            <Text className="text-sm text-gray-600 bg-gray-100 px-2 py-1 rounded mr-2">
              {rec.type}
            </Text>
            <Text className="text-sm text-gray-600">
              📍 {rec.distanceFromHotel} min
            </Text>
          </View>
          
          <Text className="text-sm text-gray-700 mb-2">{rec.description}</Text>
          <Text className="text-xs text-gray-500">{rec.address}</Text>
        </View>
      ))}
    </View>
  );
};

export default RecommendationsTab;
