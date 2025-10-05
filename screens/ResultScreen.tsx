import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, Image } from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RouteProp } from '@react-navigation/native';
import { RootStackParamList } from '../App';

type ResultScreenProps = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'Result'>;
  route: RouteProp<RootStackParamList, 'Result'>;
};

// Placeholder data - replace with actual API response
const mockResult = {
  originalText: '김치찌개',
  translation: 'Kimchi Stew',
  ingredients: ['Kimchi', 'Pork', 'Tofu', 'Green Onions'],
  verdict: 'not_safe',
  explanation: 'Contains pork which is not halal',
  flaggedIngredients: ['Pork']
};

const ResultScreen: React.FC<ResultScreenProps> = ({ navigation, route }) => {
  const { imageUri } = route.params;

  const getVerdictColor = (verdict: string) => {
    switch (verdict) {
      case 'safe':
        return 'bg-green-500';
      case 'not_safe':
        return 'bg-red-500';
      default:
        return 'bg-yellow-500';
    }
  };

  const getVerdictText = (verdict: string) => {
    switch (verdict) {
      case 'safe':
        return 'Safe to Eat';
      case 'not_safe':
        return 'Not Safe';
      default:
        return 'Uncertain';
    }
  };

  return (
    <ScrollView className="flex-1 bg-white">
      <View className="p-6">
        <Image
          source={{ uri: imageUri }}
          className="w-full h-48 rounded-lg mb-6"
          resizeMode="cover"
        />

        <View className="mb-6">
          <Text className="text-lg font-semibold text-gray-800 mb-2">Original Text</Text>
          <Text className="text-2xl text-gray-900">{mockResult.originalText}</Text>
        </View>

        <View className="mb-6">
          <Text className="text-lg font-semibold text-gray-800 mb-2">Translation</Text>
          <Text className="text-2xl text-gray-900">{mockResult.translation}</Text>
        </View>

        <View className="mb-6">
          <Text className="text-lg font-semibold text-gray-800 mb-2">Ingredients</Text>
          <View className="flex-row flex-wrap">
            {mockResult.ingredients.map((ingredient, index) => (
              <View
                key={index}
                className={`px-3 py-1 rounded-full mr-2 mb-2 ${
                  mockResult.flaggedIngredients.includes(ingredient)
                    ? 'bg-red-100'
                    : 'bg-gray-100'
                }`}
              >
                <Text
                  className={`${
                    mockResult.flaggedIngredients.includes(ingredient)
                      ? 'text-red-600'
                      : 'text-gray-600'
                  }`}
                >
                  {ingredient}
                </Text>
              </View>
            ))}
          </View>
        </View>

        <View className="mb-6">
          <Text className="text-lg font-semibold text-gray-800 mb-2">Verdict</Text>
          <View className={`${getVerdictColor(mockResult.verdict)} p-4 rounded-lg`}>
            <Text className="text-white text-xl font-bold text-center">
              {getVerdictText(mockResult.verdict)}
            </Text>
          </View>
        </View>

        <View className="mb-8">
          <Text className="text-lg font-semibold text-gray-800 mb-2">Explanation</Text>
          <Text className="text-gray-600">{mockResult.explanation}</Text>
        </View>

        <TouchableOpacity
          className="bg-green-500 px-8 py-4 rounded-full"
          onPress={() => navigation.navigate('Scan')}
        >
          <Text className="text-white text-lg font-semibold text-center">
            Scan Another Item
          </Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

export default ResultScreen; 