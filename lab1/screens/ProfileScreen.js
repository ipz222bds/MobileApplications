import React from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from 'react-native';

export default function ProfileScreen() {
  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        <Text style={styles.registrationTitle}>Реєстрація</Text>

        <View style={styles.inputGroup}>
          <Text style={styles.inputLabel}>Електронна пошта</Text>
          <TextInput
            style={styles.input}
            keyboardType="email-address"
            autoCapitalize="none"
          />
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.inputLabel}>Пароль</Text>
          <TextInput style={styles.input} secureTextEntry={true} />
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.inputLabel}>Пароль (ще раз)</Text>
          <TextInput style={styles.input} secureTextEntry={true} />
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.inputLabel}>Прізвище</Text>
          <TextInput style={styles.input} />
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.inputLabel}>Ім'я</Text>
          <TextInput style={styles.input} />
        </View>

        <TouchableOpacity style={styles.registerButton}>
          <Text style={styles.registerButtonText}>Зареєструватися</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  scrollContainer: {
    paddingHorizontal: 25,
    paddingVertical: 20,
    paddingBottom: 40, 
  },
  registrationTitle: {
    fontSize: 26,
    fontWeight: '500',
    textAlign: 'center',
    marginBottom: 25,
    color: '#333',
  },
  inputGroup: {
    marginBottom: 18,
  },
  inputLabel: {
    fontSize: 14,
    marginBottom: 6,
    color: '#333',
    fontWeight: '400',
  },
  input: {
    height: 45,
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 6,
    paddingHorizontal: 12,
    fontSize: 16,
    backgroundColor: '#fff',
  },
  registerButton: {
    backgroundColor: '#007AFF', 
    borderRadius: 6,
    paddingVertical: 14,
    marginTop: 15,
  },
  registerButtonText: {
    color: '#fff',
    textAlign: 'center',
    fontSize: 16,
    fontWeight: '600',
  },
});