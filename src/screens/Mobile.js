import {
  View,
  Text,
  SafeAreaView,
  StyleSheet,
  StatusBar,
  TextInput,
  TouchableOpacity,
  Alert,
} from 'react-native';
import React, { useState } from 'react';
import { useNavigation } from '@react-navigation/native';

const Mobile = () => {
  const [mobile, setMobile] = useState('');
  const navigation = useNavigation();

  const handleNext = () => {
    if (!mobile.trim()) {
      Alert.alert('Error', 'Please enter your mobile number');
      return;
    }

    if (mobile.length !== 10) {
      Alert.alert('Error', 'Mobile number must be 10 digits');
      return;
    }

    navigation.navigate('Location');
  };

  return (
    <SafeAreaView style={styles.mainView}>
      <StatusBar barStyle="dark-content" />

      <View style={styles.inputContainer}>
        <Text style={styles.title}>Mobile</Text>

        <TextInput
          value={mobile}
          onChangeText={text => setMobile(text.replace(/[^0-9]/g, ''))}
          placeholder="Enter your Mobile No"
          keyboardType="number-pad"
          maxLength={10}                 // ✅ limit digits
          style={styles.input}
        />

        <TouchableOpacity style={styles.nextBtn} onPress={handleNext}>
          <Text style={styles.nextText}>Next</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

export default Mobile;

const styles = StyleSheet.create({
  mainView: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },

  inputContainer: {
    width: '80%',
  },

  title: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 8,
  },

  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 12,
    borderRadius: 8,
    fontSize: 16,
  },

  nextBtn: {
    marginTop: 40,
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
