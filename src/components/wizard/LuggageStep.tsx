import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { LuggageType } from '../../types';

interface Props {
  value: LuggageType | null;
  onChange: (value: LuggageType) => void;
  onNext: () => void;
  onBack: () => void;
}

const LuggageStep: React.FC<Props> = ({ value, onChange, onNext, onBack }) => {
  const options: LuggageType[] = ['Carry-on', 'Checked'];

  return (
    <View className="flex-1 justify-between py-8">
      <View>
        <Text className="text-xl font-semibold text-gray-800 mb-2">
          What luggage are you bringing?
        </Text>
        <Text className="text-gray-600 mb-6">
          Select your luggage type
        </Text>
        {options.map((option) => (
          <TouchableOpacity
            key={option}
            className={`border rounded-lg px-4 py-4 mb-3 ${
              value === option ? 'border-blue-500 bg-blue-50' : 'border-gray-300'
            }`}
            onPress={() => onChange(option)}
          >
            <Text className={`text-base font-medium ${value === option ? 'text-blue-700' : 'text-gray-800'}`}>
              {option}
            </Text>
            <Text className="text-sm text-gray-600 mt-1">
              {option === 'Carry-on' ? 'Limited packing space' : 'More packing space'}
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

export default LuggageStep;
