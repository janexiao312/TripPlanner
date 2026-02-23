import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { TripType } from '../../types';

interface Props {
  value: TripType | null;
  onChange: (value: TripType) => void;
  onNext: () => void;
  onBack: () => void;
}

const TripTypeStep: React.FC<Props> = ({ value, onChange, onNext, onBack }) => {
  const options: TripType[] = ['Business', 'Group Leisure', 'Family Leisure', 'Alone Leisure'];

  return (
    <View className="flex-1 justify-between py-8">
      <View>
        <Text className="text-xl font-semibold text-gray-800 mb-2">
          What type of trip is this?
        </Text>
        <Text className="text-gray-600 mb-6">
          Select your trip type
        </Text>
        {options.map((option) => (
          <TouchableOpacity
            key={option}
            className={`border rounded-lg px-4 py-4 mb-3 ${
              value === option ? 'border-blue-500 bg-blue-50' : 'border-gray-300'
            }`}
            onPress={() => onChange(option)}
          >
            <Text className={`text-base ${value === option ? 'text-blue-700 font-semibold' : 'text-gray-800'}`}>
              {option}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
      <View className="flex-row gap-3">
        <TouchableOpacity
          className="flex-1 py-4 rounded-lg bg-gray-200"
          onPress={onBack}
        >
          <Text className="text-gray-800 text-center font-semibold text-lg">Back</Text>
        </TouchableOpacity>
        <TouchableOpacity
          className={`flex-1 py-4 rounded-lg ${value ? 'bg-blue-500' : 'bg-gray-300'}`}
          onPress={onNext}
          disabled={!value}
        >
          <Text className="text-white text-center font-semibold text-lg">Next</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default TripTypeStep;
