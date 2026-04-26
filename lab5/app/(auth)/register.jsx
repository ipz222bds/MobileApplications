import { View, Text, TextInput, Button, StyleSheet } from 'react-native';
import { Link } from 'expo-router';
import { useState } from 'react';
import { useAuth } from '../../context/AuthContext';

export default function RegisterScreen() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [errors, setErrors] = useState({});
  const { register } = useAuth();

  const validate = () => {
    const newErrors = {};
    if (!name.trim()) newErrors.name = "Ім'я обов'язкове";
    if (!email.trim()) newErrors.email = 'Email обов\'язковий';
    else if (!/\S+@\S+\.\S+/.test(email)) newErrors.email = 'Email некоректний';
    if (!password) newErrors.password = 'Пароль обов\'язковий';
    else if (password.length < 6) newErrors.password = 'Пароль має бути не менше 6 символів';
    if (password !== confirmPassword) newErrors.confirmPassword = 'Паролі не співпадають';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleRegister = () => {
    if (validate()) {
      register(email, password, name);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Створіть акаунт</Text>

      <TextInput
        style={[styles.input, errors.name && styles.inputError]}
        placeholder="Ім'я"
        value={name}
        onChangeText={setName}
      />
      {errors.name && <Text style={styles.errorText}>{errors.name}</Text>}

      <TextInput
        style={[styles.input, errors.email && styles.inputError]}
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
        autoCapitalize="none"
        keyboardType="email-address"
      />
      {errors.email && <Text style={styles.errorText}>{errors.email}</Text>}

      <TextInput
        style={[styles.input, errors.password && styles.inputError]}
        placeholder="Пароль"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
      />
      {errors.password && <Text style={styles.errorText}>{errors.password}</Text>}

      <TextInput
        style={[styles.input, errors.confirmPassword && styles.inputError]}
        placeholder="Підтвердження паролю"
        value={confirmPassword}
        onChangeText={setConfirmPassword}
        secureTextEntry
      />
      {errors.confirmPassword && <Text style={styles.errorText}>{errors.confirmPassword}</Text>}

      <Button title="Зареєструватися" onPress={handleRegister} />

      <Link href="/login" style={styles.link}>
        Вже маєте акаунт? Увійти
      </Link>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { 
    flex: 1, 
    justifyContent: 'center', 
    padding: 20 
  },
  title: { 
    fontSize: 24, 
    fontWeight: 'bold', 
    marginBottom: 20, 
    textAlign: 'center' 
  },
  input: { 
    borderWidth: 1, 
    borderColor: '#ccc', 
    padding: 10, 
    marginBottom: 5, 
    borderRadius: 5 
  },
  inputError: { 
    borderColor: 'red' 
  },
  errorText: { 
    color: 'red', 
    marginBottom: 10, 
    fontSize: 12 
  },
  link: { 
    marginTop: 20, 
    color: 'blue', 
    textAlign: 'center' 
  }
});