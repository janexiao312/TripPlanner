import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import { TripData, TripType, LuggageType, ActivityType, DistanceType } from '../types';
import DestinationStep from '../components/wizard/DestinationStep';
import HotelStep from '../components/wizard/HotelStep';
import DatesStep from '../components/wizard/DatesStep';
import TripTypeStep from '../components/wizard/TripTypeStep';
import LuggageStep from '../components/wizard/LuggageStep';
import PreferencesStep from '../components/wizard/PreferencesStep';
import DistanceStep from '../components/wizard/DistanceStep';

interface WizardData {
  destination: string;
  hotelAddress: string;
  departureDate: Date | null;
  returnDate: Date | null;
  tripType: TripType | null;
  luggageType: LuggageType | null;
  activityPreferences: ActivityType[];
  distancePreference: DistanceType | null;
}

interface Props {
  onComplete: (data: Partial<TripData>) => void;
}

const WizardContainer: React.FC<Props> = ({ onComplete }) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [wizardData, setWizardData] = useState<WizardData>({
    destination: '',
    hotelAddress: '',
    departureDate: null,
    returnDate: null,
    tripType: null,
    luggageType: null,
    activityPreferences: [],
    distancePreference: null,
  });

  const steps = [
    'Destination',
    'Hotel',
    'Dates',
    'Trip Type',
    'Luggage',
    'Preferences',
    'Distance',
  ];

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      onComplete(wizardData as Partial<TripData>);
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const updateData = (field: keyof WizardData, value: any) => {
    setWizardData({ ...wizardData, [field]: value });
  };

  const renderStep = () => {
    switch (currentStep) {
      case 0:
        return (
          <DestinationStep
            value={wizardData.destination}
            onChange={(val) => updateData('destination', val)}
            onNext={handleNext}
            onBack={handleBack}
          />
        );
      case 1:
        return (
          <HotelStep
            value={wizardData.hotelAddress}
            onChange={(val) => updateData('hotelAddress', val)}
            onNext={handleNext}
            onBack={handleBack}
          />
        );
      case 2:
        return (
          <DatesStep
            departureDate={wizardData.departureDate}
            returnDate={wizardData.returnDate}
            onDepartureChange={(val) => updateData('departureDate', val)}
            onReturnChange={(val) => updateData('returnDate', val)}
            onNext={handleNext}
            onBack={handleBack}
          />
        );
      case 3:
        return (
          <TripTypeStep
            value={wizardData.tripType}
            onChange={(val) => updateData('tripType', val)}
            onNext={handleNext}
            onBack={handleBack}
          />
        );
      case 4:
        return (
          <LuggageStep
            value={wizardData.luggageType}
            onChange={(val) => updateData('luggageType', val)}
            onNext={handleNext}
            onBack={handleBack}
          />
        );
      case 5:
        return (
          <PreferencesStep
            value={wizardData.activityPreferences}
            onChange={(val) => updateData('activityPreferences', val)}
            onNext={handleNext}
            onBack={handleBack}
          />
        );
      case 6:
        return (
          <DistanceStep
            value={wizardData.distancePreference}
            onChange={(val) => updateData('distancePreference', val)}
            onNext={handleNext}
            onBack={handleBack}
          />
        );
      default:
        return null;
    }
  };

  return (
    <View className="flex-1 bg-white">
      {/* Progress indicator */}
      <View className="px-6 pt-12 pb-4">
        <Text className="text-2xl font-bold text-gray-800 mb-2">Trip Planner</Text>
        <Text className="text-sm text-gray-600 mb-4">
          Step {currentStep + 1} of {steps.length}: {steps[currentStep]}
        </Text>
        <View className="flex-row">
          {steps.map((_, index) => (
            <View
              key={index}
              className={`flex-1 h-1 mx-0.5 rounded ${
                index <= currentStep ? 'bg-blue-500' : 'bg-gray-200'
              }`}
            />
          ))}
        </View>
      </View>

      {/* Step content */}
      <ScrollView className="flex-1 px-6">
        {renderStep()}
      </ScrollView>
    </View>
  );
};

export default WizardContainer;
