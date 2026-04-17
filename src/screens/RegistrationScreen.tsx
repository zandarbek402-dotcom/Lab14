import React, { useState } from 'react';
import {
  View, Text, TextInput, TouchableOpacity,
  StyleSheet, KeyboardAvoidingView,
  Platform, ScrollView, Keyboard,
  TouchableWithoutFeedback
} from 'react-native';

export default function RegistrationScreen() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: ''
  });

  const [error, setError] = useState('');

  const validateEmail = (text: string) => {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    setForm({ ...form, email: text });

    if (!regex.test(text) && text.length > 0) {
      setError('Invalid email');
    } else {
      setError('');
    }
  };

  const handleRegister = () => {
    Keyboard.dismiss();

    if (!error && form.email && form.password) {
      console.log(form);
    }
  };

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <ScrollView contentContainerStyle={{ padding: 20 }}>

          <Text>Name</Text>
          <TextInput
            style={styles.input}
            value={form.name}
            onChangeText={(t) => setForm({ ...form, name: t })}
          />

          <Text>Email</Text>
          <TextInput
            style={styles.input}
            value={form.email}
            onChangeText={validateEmail}
          />
          {error ? <Text style={{ color: 'red' }}>{error}</Text> : null}

          <Text>Password</Text>
          <TextInput
            style={styles.input}
            secureTextEntry
            value={form.password}
            onChangeText={(t) => setForm({ ...form, password: t })}
          />

          <TouchableOpacity style={styles.btn} onPress={handleRegister}>
            <Text style={{ color: '#fff' }}>Register</Text>
          </TouchableOpacity>

        </ScrollView>
      </KeyboardAvoidingView>
    </TouchableWithoutFeedback>
  );
}

const styles = StyleSheet.create({
  input: {
    height: 50,
    borderWidth: 1,
    marginBottom: 10,
    padding: 10
  },
  btn: {
    backgroundColor: 'blue',
    padding: 15,
    alignItems: 'center'
  }
});