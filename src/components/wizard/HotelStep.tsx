import React from 'react';
import { View, Text, TextInput, TouchableOpacity } from 'react-native';

interface Props {
  value: string;
  onChange: (value: string) => void;
  onNext: () => void;
  onBack: () => void;
}

const HotelStep: React.FC<Props> = ({ value, onChange, onNext, onBack }) => {
  const isValid = value.trim().length > 0;

  return (
    <View className="flex-1 justify-between py-8">
      <View>
        <Text className="text-xl font-semibold text-gray-800 mb-2">
          Where are you staying?
        </Text>
        <Text className="text-gray-600 mb-6">
          Enter your hotel address
        </Text>
        <TextInput
          className="border border-gray-300 rounded-lg px-4 py-3 text-base"
          placeholder="Hotel address"
          value={value}
          onChangeText={onChange}
          multiline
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

export default HotelStep;
