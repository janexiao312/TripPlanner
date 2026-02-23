import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import { TripData } from '../types';
import PackingListTab from '../components/results/PackingListTab';
import RecommendationsTab from '../components/results/RecommendationsTab';
import WeatherDisplay from '../components/results/WeatherDisplay';

interface Props {
  tripData: TripData;
  onUpdatePackingList: (packingList: TripData['packingList']) => void;
}

type TabType = 'packing' | 'recommendations';

const ResultsScreen: React.FC<Props> = ({ tripData, onUpdatePackingList }) => {
  const [activeTab, setActiveTab] = useState<TabType>('packing');

  return (
    <View className="flex-1 bg-white">
      {/* Header */}
      <View className="px-6 pt-12 pb-4 bg-blue-500">
        <Text className="text-2xl font-bold text-white mb-1">
          {tripData.destination}
        </Text>
        <Text className="text-blue-100">
          {tripData.departureDate.toLocaleDateString()} - {tripData.returnDate.toLocaleDateString()}
        </Text>
      </View>

      {/* Weather Display */}
      <WeatherDisplay forecast={tripData.weatherForecast} />

      {/* Tab Navigation */}
      <View className="flex-row border-b border-gray-200">
        <TouchableOpacity
          className={`flex-1 py-4 ${activeTab === 'packing' ? 'border-b-2 border-blue-500' : ''}`}
          onPress={() => setActiveTab('packing')}
        >
          <Text className={`text-center font-semibold ${activeTab === 'packing' ? 'text-blue-500' : 'text-gray-600'}`}>
            Packing List
          </Text>
        </TouchableOpacity>
        <TouchableOpacity
          className={`flex-1 py-4 ${activeTab === 'recommendations' ? 'border-b-2 border-blue-500' : ''}`}
          onPress={() => setActiveTab('recommendations')}
        >
          <Text className={`text-center font-semibold ${activeTab === 'recommendations' ? 'text-blue-500' : 'text-gray-600'}`}>
            Recommendations
          </Text>
        </TouchableOpacity>
      </View>

      {/* Tab Content */}
      <ScrollView className="flex-1">
        {activeTab === 'packing' ? (
          <PackingListTab
            packingList={tripData.packingList}
            onUpdate={onUpdatePackingList}
          />
        ) : (
          <RecommendationsTab recommendations={tripData.recommendations} />
        )}
      </ScrollView>
    </View>
  );
};

export default ResultsScreen;
