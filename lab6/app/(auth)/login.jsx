import { useState } from "react";
import {
  View,
  Text,
  TextInput,
  Button,
  Alert,
  StyleSheet,
  TouchableOpacity,
} from "react-native";
import { Link } from "expo-router";
import { sendPasswordResetEmail } from "firebase/auth";
import { useAuth } from "../../context/auth";
import { auth } from "../../firebaseConfig";

export default function LoginScreen() {
  const { signIn } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  async function handleLogin() {
    try {
      await signIn(email, password);
    } catch (error) {
      Alert.alert("Помилка входу", error.message);
    }
  }

  async function handlePasswordReset() {
    if (!email.trim()) {
      Alert.alert("Введіть email", "Будь ласка, введіть вашу пошту для скидання пароля.");
      return;
    }
    try {
      await sendPasswordResetEmail(auth, email);
      Alert.alert("Лист відправлено", `Інструкції надіслано на ${email}`);
    } catch (error) {
      Alert.alert("Помилка", error.message);
    }
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Вхід</Text>

      <TextInput
        style={styles.input}
        placeholder="Email"
        value={email}
        onChangeText={setEmail}
        autoCapitalize="none"
        keyboardType="email-address"
      />

      <TextInput
        style={styles.input}
        placeholder="Пароль"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
      />

      <TouchableOpacity onPress={handlePasswordReset} style={styles.resetButton}>
        <Text style={styles.resetText}>Забули пароль?</Text>
      </TouchableOpacity>

      <Button title="Увійти" onPress={handleLogin} />

      <Link href="/register" style={styles.link}>
        Немає акаунту? Зареєструватися
      </Link>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    paddingHorizontal: 24,
    gap: 12,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
  },
  resetButton: {
    alignSelf: "flex-end",
  },
  resetText: {
    color: "#007AFF",
    fontSize: 14,
  },
  link: {
    textAlign: "center",
    marginTop: 8,
    color: "#007AFF",
    fontSize: 15,
  },
});
