import React, { useState } from 'react';
import { View, Text, TouchableOpacity, ScrollView, Switch } from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../App';

type ProfileSetupScreenProps = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'ProfileSetup'>;
};

type DietaryPreference = {
  id: string;
  label: string;
  description: string;
};

const dietaryPreferences: DietaryPreference[] = [
  { id: 'halal', label: 'Halal', description: 'No pork or alcohol' },
  { id: 'vegan', label: 'Vegan', description: 'No animal products' },
  { id: 'vegetarian', label: 'Vegetarian', description: 'No meat products' },
  { id: 'glutenFree', label: 'Gluten-Free', description: 'No wheat, barley, rye' },
  { id: 'dairyFree', label: 'Dairy-Free', description: 'No milk products' },
  { id: 'peanutAllergy', label: 'Peanut Allergy', description: 'No peanuts' },
];

const ProfileSetupScreen: React.FC<ProfileSetupScreenProps> = ({ navigation }) => {
  const [preferences, setPreferences] = useState<Record<string, boolean>>({});

  const togglePreference = (id: string) => {
    setPreferences(prev => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  const handleSave = () => {
    // TODO: Save preferences to AsyncStorage or Firebase
    navigation.navigate('Scan');
  };

  return (
    <ScrollView className="flex-1 bg-white">
      <View className="p-6">
        <Text className="text-2xl font-bold text-gray-800 mb-6">
          Select Your Dietary Preferences
        </Text>
        
        {dietaryPreferences.map((pref) => (
          <View key={pref.id} className="flex-row items-center justify-between py-4 border-b border-gray-200">
            <View className="flex-1">
              <Text className="text-lg font-semibold text-gray-800">{pref.label}</Text>
              <Text className="text-sm text-gray-600">{pref.description}</Text>
            </View>
            <Switch
              value={preferences[pref.id] || false}
              onValueChange={() => togglePreference(pref.id)}
              trackColor={{ false: '#d1d5db', true: '#34d399' }}
              thumbColor={preferences[pref.id] ? '#059669' : '#f3f4f6'}
            />
          </View>
        ))}

        <TouchableOpacity
          className="bg-green-500 px-8 py-4 rounded-full mt-8"
          onPress={handleSave}
        >
          <Text className="text-white text-lg font-semibold text-center">Save Profile</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

export default ProfileSetupScreen; 