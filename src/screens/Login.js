import {
  View,
  Text,
  SafeAreaView,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  Alert,
} from 'react-native';
import React, { useState } from 'react';
import { useNavigation } from '@react-navigation/native';

const Login = () => {
  const [email, setEmail] = useState('');
  const [otp, setOtp] = useState('');
  const [otpSent, setOtpSent] = useState(false);
  const navigation= useNavigation();

  // 📩 Send OTP
  const handleSendOtp = () => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!email.trim()) {
      Alert.alert('Error', 'Please enter email');
      return;
    }

    if (!emailRegex.test(email)) {
      Alert.alert('Error', 'Enter valid email');
      return;
    }

    // 🔥 API CALL WILL COME HERE
    console.log('OTP sent to:', email);

    setOtpSent(true);
    Alert.alert('Success', 'OTP sent to your email');
  };

  // ✅ Verify OTP
  const handleVerifyOtp = () => {
    if (otp.length !== 6) {
      Alert.alert('Error', 'Enter 6 digit OTP');
      return;
    }

    // 🔥 VERIFY OTP API HERE
    console.log('OTP Verified:', otp);

    Alert.alert('Success', 'Login Successful');
    navigation.navigate('TabNavigation')
  };

  return (
    <SafeAreaView style={styles.mainView}>
      <Text style={styles.title}>Login</Text>

      {/* Email Input */}
      <TextInput
        value={email}
        onChangeText={setEmail}
        placeholder="Enter Email"
        keyboardType="email-address"
        autoCapitalize="none"
        style={styles.input}
      />

      {/* Send OTP Button */}
      {!otpSent && (
        <TouchableOpacity style={styles.btn} onPress={handleSendOtp}>
          <Text style={styles.btnText}>Send OTP</Text>
        </TouchableOpacity>
      )}

      {/* OTP Input */}
      {otpSent && (
        <>
          <TextInput
            value={otp}
            onChangeText={text => setOtp(text.replace(/[^0-9]/g, ''))}
            placeholder="Enter OTP"
            keyboardType="number-pad"
            maxLength={6}
            style={styles.input}
          />

          <TouchableOpacity style={styles.btn} onPress={handleVerifyOtp}>
            <Text style={styles.btnText}>Verify & Login</Text>
          </TouchableOpacity>
        </>
      )}
    </SafeAreaView>
  );
};

export default Login;

const styles = StyleSheet.create({
  mainView: {
    flex: 1,
    justifyContent: 'center',
    padding: 24,
  },

  title: {
    fontSize: 22,
    fontWeight: '700',
    marginBottom: 30,
    textAlign: 'center',
  },

  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 14,
    borderRadius: 8,
    fontSize: 16,
    marginBottom: 16,
  },

  btn: {
    backgroundColor: '#2D6EFF',
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 10,
  },

  btnText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});
