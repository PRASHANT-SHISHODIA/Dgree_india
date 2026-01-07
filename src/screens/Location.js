import {
  View,
  Text,
  SafeAreaView,
  StyleSheet,
  StatusBar,
  TouchableOpacity,
  PermissionsAndroid,
  Platform,
  Alert,
  ActivityIndicator,
} from 'react-native';
import React, { useEffect, useState } from 'react';
// import Geolocation from 'react-native-geolocation-service';
// import Geocoder from 'react-native-geocoding';
import Icon from 'react-native-vector-icons/Ionicons';
import { useNavigation } from '@react-navigation/native';

// 🔑 Initialize once
// Geocoder.init("YOUR_GOOGLE_MAPS_API_KEY");

const Location = () => {
  const navigation = useNavigation();
  const [loading, setLoading] = useState(true);
  const [address, setAddress] = useState('');

  const requestPermission = async () => {
    if (Platform.OS === 'android') {
      const granted = await PermissionsAndroid.request(
        PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION
      );
      return granted === PermissionsAndroid.RESULTS.GRANTED;
    }
    return true;
  };

  const getLiveLocation = async () => {
    const hasPermission = await requestPermission();
    if (!hasPermission) {
      Alert.alert('Permission denied');
      return;
    }

    Geolocation.getCurrentPosition(
      async position => {
        const { latitude, longitude } = position.coords;

        const geo = await Geocoder.from(latitude, longitude);
        const formattedAddress = geo.results[0].formatted_address;

        setAddress(formattedAddress);
        setLoading(false);
      },
      error => {
        Alert.alert('Location error', error.message);
        setLoading(false);
      },
      { enableHighAccuracy: true, timeout: 15000 }
    );
  };

  useEffect(() => {
    getLiveLocation();
  }, []);

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />

      <Text style={styles.title}>Your Location</Text>

      {loading ? (
        <ActivityIndicator size="large" color="#2D6EFF" />
      ) : (
        <View style={styles.locationBox}>
          <Icon name="location-sharp" size={28} color="#2D6EFF" />
          <Text style={styles.locationText}>{address}</Text>
        </View>
      )}

      <TouchableOpacity
        style={styles.nextBtn}
        onPress={() => navigation.navigate('Login')}
      >
        <Text style={styles.nextText}>Next</Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
};

export default Location;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    justifyContent: 'center',
  },

  title: {
    fontSize: 20,
    fontWeight: '700',
    marginBottom: 20,
    textAlign: 'center',
  },

  locationBox: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#EEF2FF',
    padding: 16,
    borderRadius: 10,
    marginBottom: 40,
  },

  locationText: {
    marginLeft: 10,
    fontSize: 15,
    flex: 1,
  },

  nextBtn: {
    backgroundColor: '#2D6EFF',
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
  },

  nextText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});
