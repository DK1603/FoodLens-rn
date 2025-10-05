import React, { useState } from 'react';
import { View, Text, TouchableOpacity, Switch, ScrollView } from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../App';

type SettingsScreenProps = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'Settings'>;
};

const SettingsScreen: React.FC<SettingsScreenProps> = ({ navigation }) => {
  const [localTips, setLocalTips] = useState(true);
  const [notifications, setNotifications] = useState(true);

  const handleEditProfile = () => {
    navigation.navigate('ProfileSetup');
  };

  return (
    <ScrollView className="flex-1 bg-gray-50">
      <View className="p-6">
        <View className="mb-8">
          <Text className="text-2xl font-bold text-gray-800 mb-6">Settings</Text>
          
          <TouchableOpacity
            className="bg-white p-4 rounded-lg mb-4"
            onPress={handleEditProfile}
          >
            <Text className="text-lg font-semibold text-gray-800">Edit Dietary Profile</Text>
            <Text className="text-gray-600">Update your dietary preferences and restrictions</Text>
          </TouchableOpacity>

          <View className="bg-white p-4 rounded-lg mb-4">
            <View className="flex-row justify-between items-center">
              <View>
                <Text className="text-lg font-semibold text-gray-800">Local Tips</Text>
                <Text className="text-gray-600">Show cultural food context</Text>
              </View>
              <Switch
                value={localTips}
                onValueChange={setLocalTips}
                trackColor={{ false: '#d1d5db', true: '#34d399' }}
                thumbColor={localTips ? '#059669' : '#f3f4f6'}
              />
            </View>
          </View>

          <View className="bg-white p-4 rounded-lg mb-4">
            <View className="flex-row justify-between items-center">
              <View>
                <Text className="text-lg font-semibold text-gray-800">Notifications</Text>
                <Text className="text-gray-600">Get alerts about new features</Text>
              </View>
              <Switch
                value={notifications}
                onValueChange={setNotifications}
                trackColor={{ false: '#d1d5db', true: '#34d399' }}
                thumbColor={notifications ? '#059669' : '#f3f4f6'}
              />
            </View>
          </View>
        </View>

        <View className="mb-8">
          <Text className="text-xl font-bold text-gray-800 mb-4">About</Text>
          
          <View className="bg-white p-4 rounded-lg mb-4">
            <Text className="text-lg font-semibold text-gray-800">Version</Text>
            <Text className="text-gray-600">1.0.0</Text>
          </View>

          <TouchableOpacity className="bg-white p-4 rounded-lg mb-4">
            <Text className="text-lg font-semibold text-gray-800">Privacy Policy</Text>
          </TouchableOpacity>

          <TouchableOpacity className="bg-white p-4 rounded-lg">
            <Text className="text-lg font-semibold text-gray-800">Terms of Service</Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity className="bg-red-500 p-4 rounded-lg">
          <Text className="text-white text-lg font-semibold text-center">Clear Scan History</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

export default SettingsScreen; 