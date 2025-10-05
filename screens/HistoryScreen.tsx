import React from 'react';
import { View, Text, FlatList, TouchableOpacity } from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../App';

type HistoryScreenProps = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'History'>;
};

// Placeholder data - replace with actual data from storage
const mockHistory = [
  {
    id: '1',
    date: '2024-02-20',
    foodName: '김치찌개',
    translation: 'Kimchi Stew',
    verdict: 'not_safe',
  },
  {
    id: '2',
    date: '2024-02-19',
    foodName: '비빔밥',
    translation: 'Bibimbap',
    verdict: 'safe',
  },
  {
    id: '3',
    date: '2024-02-18',
    foodName: '떡볶이',
    translation: 'Tteokbokki',
    verdict: 'uncertain',
  },
];

const HistoryScreen: React.FC<HistoryScreenProps> = ({ navigation }) => {
  const getVerdictColor = (verdict: string) => {
    switch (verdict) {
      case 'safe':
        return 'bg-green-100 text-green-800';
      case 'not_safe':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-yellow-100 text-yellow-800';
    }
  };

  const getVerdictText = (verdict: string) => {
    switch (verdict) {
      case 'safe':
        return 'Safe';
      case 'not_safe':
        return 'Not Safe';
      default:
        return 'Uncertain';
    }
  };

  const renderHistoryItem = ({ item }: { item: typeof mockHistory[0] }) => (
    <TouchableOpacity
      className="bg-white p-4 mb-4 rounded-lg shadow-sm"
      onPress={() => {
        // TODO: Navigate to detailed view
      }}
    >
      <View className="flex-row justify-between items-center mb-2">
        <Text className="text-lg font-semibold text-gray-800">{item.translation}</Text>
        <View className={`px-3 py-1 rounded-full ${getVerdictColor(item.verdict)}`}>
          <Text className="text-sm font-medium">
            {getVerdictText(item.verdict)}
          </Text>
        </View>
      </View>
      <Text className="text-gray-600 mb-1">{item.foodName}</Text>
      <Text className="text-sm text-gray-500">{item.date}</Text>
    </TouchableOpacity>
  );

  return (
    <View className="flex-1 bg-gray-50">
      <FlatList
        data={mockHistory}
        renderItem={renderHistoryItem}
        keyExtractor={item => item.id}
        contentContainerClassName="p-4"
        ListEmptyComponent={
          <View className="flex-1 justify-center items-center py-8">
            <Text className="text-gray-500">No scan history yet</Text>
          </View>
        }
      />
    </View>
  );
};

export default HistoryScreen; 