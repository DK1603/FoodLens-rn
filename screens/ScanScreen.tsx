import React, { useState } from 'react';
import { View, Text, TouchableOpacity, Image, ActivityIndicator } from 'react-native';
import { Camera, CameraType } from 'expo-camera';
import * as ImagePicker from 'expo-image-picker';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../App';

type ScanScreenProps = {
  navigation: NativeStackNavigationProp<RootStackParamList, 'Scan'>;
};

const ScanScreen: React.FC<ScanScreenProps> = ({ navigation }) => {
  const [hasPermission, setHasPermission] = useState<boolean | null>(null);
  const [camera, setCamera] = useState<Camera | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  React.useEffect(() => {
    (async () => {
      const { status } = await Camera.requestCameraPermissionsAsync();
      setHasPermission(status === 'granted');
    })();
  }, []);

  const takePicture = async () => {
    if (camera) {
      setIsLoading(true);
      try {
        const photo = await camera.takePictureAsync();
        // TODO: Send photo to OCR & analysis API
        navigation.navigate('Result', { imageUri: photo.uri });
      } catch (error) {
        console.error('Error taking picture:', error);
      } finally {
        setIsLoading(false);
      }
    }
  };

  const pickImage = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      allowsEditing: true,
      quality: 1,
    });

    if (!result.canceled) {
      setIsLoading(true);
      try {
        // TODO: Send image to OCR & analysis API
        navigation.navigate('Result', { imageUri: result.assets[0].uri });
      } catch (error) {
        console.error('Error processing image:', error);
      } finally {
        setIsLoading(false);
      }
    }
  };

  if (hasPermission === null) {
    return <View className="flex-1 justify-center items-center">
      <Text>Requesting camera permission...</Text>
    </View>;
  }

  if (hasPermission === false) {
    return <View className="flex-1 justify-center items-center">
      <Text>No access to camera</Text>
    </View>;
  }

  return (
    <View className="flex-1 bg-black">
      <Camera
        ref={ref => setCamera(ref)}
        type={CameraType.back}
        className="flex-1"
      >
        <View className="flex-1 bg-transparent">
          <View className="flex-1 justify-end pb-10 px-6">
            <TouchableOpacity
              className="bg-white p-4 rounded-full mb-4"
              onPress={takePicture}
              disabled={isLoading}
            >
              <Text className="text-center text-lg font-semibold">
                {isLoading ? 'Processing...' : 'Take Photo'}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              className="bg-gray-600 p-4 rounded-full"
              onPress={pickImage}
              disabled={isLoading}
            >
              <Text className="text-white text-center text-lg font-semibold">
                Choose from Gallery
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </Camera>

      {isLoading && (
        <View className="absolute inset-0 bg-black/50 justify-center items-center">
          <ActivityIndicator size="large" color="#fff" />
          <Text className="text-white mt-4">Processing image...</Text>
        </View>
      )}
    </View>
  );
};

export default ScanScreen; 