import React from 'react';
import { View, Text, TextInput, TouchableOpacity } from 'react-native';

interface Props {
  value: string;
  onChange: (value: string) => void;
  onNext: () => void;
  onBack: () => void;
}

const DestinationStep: React.FC<Props> = ({ value, onChange, onNext }) => {
  const isValid = value.trim().length > 0;

  return (
    <View className="flex-1 justify-between py-8">
      <View>
        <Text className="text-xl font-semibold text-gray-800 mb-2">
          Where are you going?
        </Text>
        <Text className="text-gray-600 mb-6">
          Enter your destination city
        </Text>
        <TextInput
          className="border border-gray-300 rounded-lg px-4 py-3 text-base"
          placeholder="e.g., Seattle, San Francisco, Chicago, New York"
          value={value}
          onChangeText={onChange}
        />
      </View>
      <TouchableOpacity
        className={`py-4 rounded-lg ${isValid ? 'bg-blue-500' : 'bg-gray-300'}`}
        onPress={onNext}
        disabled={!isValid}
      >
        <Text className="text-white text-center font-semibold text-lg">Next</Text>
      </TouchableOpacity>
    </View>
  );
};

export default DestinationStep;
