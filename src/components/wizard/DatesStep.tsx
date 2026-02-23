import React from 'react';
import { View, Text, TouchableOpacity, TextInput } from 'react-native';

interface Props {
  departureDate: Date | null;
  returnDate: Date | null;
  onDepartureChange: (date: Date) => void;
  onReturnChange: (date: Date) => void;
  onNext: () => void;
  onBack: () => void;
}

const DatesStep: React.FC<Props> = ({
  departureDate,
  returnDate,
  onDepartureChange,
  onReturnChange,
  onNext,
  onBack,
}) => {
  const isValid = departureDate !== null && returnDate !== null;

  const handleDepartureChange = (text: string) => {
    const date = new Date(text);
    if (!isNaN(date.getTime())) {
      onDepartureChange(date);
    }
  };

  const handleReturnChange = (text: string) => {
    const date = new Date(text);
    if (!isNaN(date.getTime())) {
      onReturnChange(date);
    }
  };

  return (
    <View className="flex-1 justify-between py-8">
      <View>
        <Text className="text-xl font-semibold text-gray-800 mb-2">
          When are you traveling?
        </Text>
        <Text className="text-gray-600 mb-6">
          Select your travel dates
        </Text>
        
        <Text className="text-sm font-medium text-gray-700 mb-2">Departure Date</Text>
        <TextInput
          className="border border-gray-300 rounded-lg px-4 py-3 text-base mb-4"
          placeholder="YYYY-MM-DD"
          value={departureDate ? departureDate.toISOString().split('T')[0] : ''}
          onChangeText={handleDepartureChange}
        />
        
        <Text className="text-sm font-medium text-gray-700 mb-2">Return Date</Text>
        <TextInput
          className="border border-gray-300 rounded-lg px-4 py-3 text-base"
          placeholder="YYYY-MM-DD"
          value={returnDate ? returnDate.toISOString().split('T')[0] : ''}
          onChangeText={handleReturnChange}
        />
      </View>
      
      <View className="flex-row gap-3">
        <TouchableOpacity
          className="flex-1 py-4 rounded-lg bg-gray-200"
          onPress={onBack}
        >
          <Text className="text-gray-800 text-center font-semibold text-lg">Back</Text>
        </TouchableOpacity>
        <TouchableOpacity
          className={`flex-1 py-4 rounded-lg ${isValid ? 'bg-blue-500' : 'bg-gray-300'}`}
          onPress={onNext}
          disabled={!isValid}
        >
          <Text className="text-white text-center font-semibold text-lg">Next</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default DatesStep;
