import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { ActivityType } from '../../types';

interface Props {
  value: ActivityType[];
  onChange: (value: ActivityType[]) => void;
  onNext: () => void;
  onBack: () => void;
}

const PreferencesStep: React.FC<Props> = ({ value, onChange, onNext, onBack }) => {
  const options: ActivityType[] = [
    'Dining',
    'Museums/Culture',
    'Outdoor Activities',
    'Shopping',
    'Nightlife',
    'Family-Friendly',
  ];

  const togglePreference = (option: ActivityType) => {
    if (value.includes(option)) {
      onChange(value.filter((v) => v !== option));
    } else {
      onChange([...value, option]);
    }
  };

  return (
    <View className="flex-1 justify-between py-8">
      <View>
        <Text className="text-xl font-semibold text-gray-800 mb-2">
          What are you interested in?
        </Text>
        <Text className="text-gray-600 mb-6">
          Select all that apply
        </Text>
        {options.map((option) => (
          <TouchableOpacity
            key={option}
            className={`border rounded-lg px-4 py-4 mb-3 ${
              value.includes(option) ? 'border-blue-500 bg-blue-50' : 'border-gray-300'
            }`}
            onPress={() => togglePreference(option)}
          >
            <Text className={`text-base ${value.includes(option) ? 'text-blue-700 font-semibold' : 'text-gray-800'}`}>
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
          className={`flex-1 py-4 rounded-lg ${value.length > 0 ? 'bg-blue-500' : 'bg-gray-300'}`}
          onPress={onNext}
          disabled={value.length === 0}
        >
          <Text className="text-white text-center font-semibold text-lg">Next</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default PreferencesStep;
