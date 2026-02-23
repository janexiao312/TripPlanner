import React, { useState, useEffect } from 'react';
import { SafeAreaView, ActivityIndicator, View } from 'react-native';
import WizardContainer from './src/screens/WizardContainer';
import ResultsScreen from './src/screens/ResultsScreen';
import { TripData } from './src/types';
import WeatherService from './src/services/WeatherService';
import PackingListGenerator from './src/services/PackingListGenerator';
import RecommendationService from './src/services/RecommendationService';
import StorageService from './src/services/StorageService';

function App(): React.JSX.Element {
  const [tripData, setTripData] = useState<TripData | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadTripData();
  }, []);

  const loadTripData = async () => {
    try {
      const savedData = await StorageService.getTripData();
      if (savedData) {
        setTripData(savedData);
      }
    } catch (error) {
      console.error('Failed to load trip data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleWizardComplete = async (wizardData: Partial<TripData>) => {
    try {
      setLoading(true);

      // Fetch weather forecast
      const weatherForecast = await WeatherService.getForecast(
        wizardData.destination!,
        wizardData.departureDate!,
        wizardData.returnDate!
      );

      // Generate packing list
      const packingList = PackingListGenerator.generate(
        weatherForecast,
        wizardData.tripType!,
        wizardData.luggageType!
      );

      // Get recommendations
      const recommendations = RecommendationService.getRecommendations(
        wizardData.destination!,
        wizardData.hotelAddress!,
        wizardData.activityPreferences!,
        wizardData.distancePreference!
      );

      // Assemble complete trip data
      const completeTripData: TripData = {
        destination: wizardData.destination!,
        hotelAddress: wizardData.hotelAddress!,
        departureDate: wizardData.departureDate!,
        returnDate: wizardData.returnDate!,
        tripType: wizardData.tripType!,
        luggageType: wizardData.luggageType!,
        activityPreferences: wizardData.activityPreferences!,
        distancePreference: wizardData.distancePreference!,
        weatherForecast,
        packingList,
        recommendations,
        createdAt: new Date(),
        lastModified: new Date(),
      };

      // Save to storage
      await StorageService.saveTripData(completeTripData);
      setTripData(completeTripData);
    } catch (error) {
      console.error('Failed to complete wizard:', error);
      alert('Failed to load trip data. Please check your internet connection and try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleUpdatePackingList = async (packingList: TripData['packingList']) => {
    if (tripData) {
      const updatedTripData = { ...tripData, packingList, lastModified: new Date() };
      setTripData(updatedTripData);
      await StorageService.saveTripData(updatedTripData);
    }
  };

  if (loading) {
    return (
      <SafeAreaView className="flex-1 bg-white">
        <View className="flex-1 justify-center items-center">
          <ActivityIndicator size="large" color="#3B82F6" />
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView className="flex-1 bg-white">
      {tripData ? (
        <ResultsScreen
          tripData={tripData}
          onUpdatePackingList={handleUpdatePackingList}
        />
      ) : (
        <WizardContainer onComplete={handleWizardComplete} />
      )}
    </SafeAreaView>
  );
}

export default App;
