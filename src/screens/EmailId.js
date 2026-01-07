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

const EmailId = () => {
  const [email, setEmail] = useState('');
  const navigation = useNavigation();

  const handleNext = () => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!email.trim()) {
      Alert.alert('Error', 'Please enter your email');
      return;
    }

    if (!emailRegex.test(email)) {
      Alert.alert('Error', 'Please enter a valid email');
      return;
    }

    navigation.navigate('Mobile');
  };

  return (
    <SafeAreaView style={styles.mainView}>
      <StatusBar barStyle="dark-content" />

      <View style={styles.inputContainer}>
        <Text style={styles.title}>Email ID</Text>

        <TextInput
          value={email}
          onChangeText={setEmail}
          placeholder="Enter your Email"
          style={styles.input}
          keyboardType="email-address"   // ✅ Email keyboard
          autoCapitalize="none"          // ✅ No capital letters
          autoCorrect={false}            // ✅ Disable auto correct
          returnKeyType="next"
        />

        <TouchableOpacity style={styles.nextBtn} onPress={handleNext}>
          <Text style={styles.nextText}>Next</Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
};

export default EmailId;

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
