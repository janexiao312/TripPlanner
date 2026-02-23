import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { DistanceType } from '../../types';

interface Props {
  value: DistanceType | null;
  onChange: (value: DistanceType) => void;
  onNext: () => void;
  onBack: () => void;
}

const DistanceStep: React.FC<Props> = ({ value, onChange, onNext, onBack }) => {
  const options: { type: DistanceType; description: string }[] = [
    { type: 'Walking', description: 'Within 20 minutes walking distance' },
    { type: 'Driving', description: 'Willing to drive to activities' },
  ];

  return (
    <View className="flex-1 justify-between py-8">
      <View>
        <Text className="text-xl font-semibold text-gray-800 mb-2">
          How far will you travel?
        </Text>
        <Text className="text-gray-600 mb-6">
          Select your preferred distance
        </Text>
        {options.map((option) => (
          <TouchableOpacity
            key={option.type}
            className={`border rounded-lg px-4 py-4 mb-3 ${
              value === option.type ? 'border-blue-500 bg-blue-50' : 'border-gray-300'
            }`}
            onPress={() => onChange(option.type)}
          >
            <Text className={`text-base font-medium ${value === option.type ? 'text-blue-700' : 'text-gray-800'}`}>
              {option.type}
            </Text>
            <Text className="text-sm text-gray-600 mt-1">
              {option.description}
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
          <Text className="text-white text-center font-semibold text-lg">Complete</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default DistanceStep;
