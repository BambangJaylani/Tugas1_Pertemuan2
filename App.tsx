import React, { useState } from 'react';

import {
  View,
  StyleSheet,
  Alert,
  Text,
  StatusBar,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';

import Card from './src/components/Card';
import CustomButton from './src/components/CustomButton';
import CustomInput from './src/components/CustomInput';

export default function App() {
  const [nama, setNama] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = () => {
    Alert.alert(
      'Login Berhasil',
      `Selamat datang ${nama}`
    );
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="light-content" />

      <View style={styles.header}>
        <Ionicons
          name="shield-checkmark"
          size={95}
          color="#38bdf8"
        />

        <Text style={styles.title}>
          MOBILE LOGIN
        </Text>

        <Text style={styles.subtitle}>
          Secure Access System
        </Text>
      </View>

      <Card style={styles.card}>
        <CustomInput
          label="Username"
          placeholder="Masukkan username"
          value={nama}
          onChangeText={setNama}
        />

        <CustomInput
          label="Password"
          placeholder="Masukkan password"
          value={password}
          onChangeText={setPassword}
          secureTextEntry
        />

        <CustomButton
          title="LOGIN"
          onPress={handleLogin}
        />

        <CustomButton
          title="REGISTER"
          variant="secondary"
          onPress={() =>
            Alert.alert('Menu Register')
          }
        />

        <CustomButton
          title="DELETE ACCOUNT"
          variant="danger"
          onPress={() =>
            Alert.alert('Data Dihapus')
          }
        />
      </Card>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#111827',
    justifyContent: 'center',
    padding: 20,
  },

  header: {
    alignItems: 'center',
    marginBottom: 35,
  },

  title: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#38bdf8',
    marginTop: 10,
    letterSpacing: 2,
  },

  subtitle: {
    fontSize: 16,
    color: '#d1d5db',
    marginTop: 8,
    letterSpacing: 1,
  },

  card: {
    backgroundColor: '#1f2937',
    borderRadius: 30,
    padding: 25,
    borderWidth: 1,
    borderColor: '#374151',
  },
});