import React from 'react';
import { View, Text, TouchableOpacity, Image } from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../App';

type WelcomeScreenProps = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'Welcome'>;
};

const WelcomeScreen: React.FC<WelcomeScreenProps> = ({ navigation }) => {
  return (
    <View className="flex-1 bg-white">
      <View className="flex-1 justify-center items-center px-6">
        <Text className="text-4xl font-bold text-green-600 mb-4">FoodLens</Text>
        <Text className="text-lg text-gray-600 text-center mb-8">
          Your Korean food companion. Scan, translate, and understand what's in your food.
        </Text>
        
        <TouchableOpacity
          className="bg-green-500 px-8 py-4 rounded-full mb-4"
          onPress={() => navigation.navigate('ProfileSetup')}
        >
          <Text className="text-white text-lg font-semibold">Get Started</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default WelcomeScreen; 