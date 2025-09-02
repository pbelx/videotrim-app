import React from 'react';
import { StyleSheet, View, Text, TouchableOpacity, Alert } from 'react-native';
import { showEditor } from 'react-native-video-trim';
import { launchImageLibrary } from 'react-native-image-picker';
import VideoDetectionService from '../services/videoDetectService';

export default function App() {
  const openVideoPicker = async () => {
    try {
      const result = await launchImageLibrary({
        mediaType: 'video',
      });

      if (result.didCancel) {
        console.log('User cancelled image picker');
      } else if (result.errorCode) {
        Alert.alert('Error', 'An error occurred while selecting the video. Please try another video.');
      } else if (result.assets && result.assets[0].uri) {
        const videoUri = result.assets[0].uri;
        const metadata = await VideoDetectionService.getVideoMetadata(videoUri);

        if (metadata.isValid) {
          showEditor(videoUri);
        } else {
          Alert.alert('Error', metadata.error || 'Invalid video file. Please select another video.');
        }
      }
    } catch (error) {
      console.error('An error occurred: ', error);
      Alert.alert('Error', 'An error occurred while selecting the video. Please try another video.');
    }
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity
        onPress={openVideoPicker}
        style={styles.button}
      >
        <Text style={styles.buttonText}>Pick a video</Text>
      </TouchableOpacity>

      <TouchableOpacity
        onPress={async () => {
          const metadata = await VideoDetectionService.getVideoMetadataFromURL(
            "https://www.learningcontainer.com/wp-content/uploads/2020/05/sample-mp4-video-file-download.mp4"
          );
          console.log(metadata);
        }}
        style={styles.button}
      >
        <Text style={styles.buttonText}>Test remote video</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  button: {
    backgroundColor: '#007AFF',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 5,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
  },
});
