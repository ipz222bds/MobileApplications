import { useEffect, useState } from "react";
import {
  View,
  Text,
  TextInput,
  Button,
  Alert,
  StyleSheet,
  ActivityIndicator,
  TouchableOpacity,
  ScrollView,
} from "react-native";
import { doc, getDoc, setDoc, deleteDoc } from "firebase/firestore";
import {
  deleteUser,
  EmailAuthProvider,
  reauthenticateWithCredential,
} from "firebase/auth";
import { useAuth } from "../../context/auth";
import { db } from "../../firebaseConfig";

export default function ProfileScreen() {
  const { user, signOut } = useAuth();

  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [city, setCity] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    async function loadProfile() {
      if (!user) return;
      setLoading(true);
      try {
        const snapshot = await getDoc(doc(db, "users", user.uid));
        if (snapshot.exists()) {
          const data = snapshot.data();
          setName(data.name ?? "");
          setAge(data.age ?? "");
          setCity(data.city ?? "");
        }
      } catch (error) {
        Alert.alert("Помилка", error.message);
      } finally {
        setLoading(false);
      }
    }

    loadProfile();
  }, [user]);

  async function handleSave() {
    setLoading(true);
    try {
      await setDoc(
        doc(db, "users", user.uid),
        { name, age, city },
        { merge: true }
      );
      Alert.alert("Збережено", "Дані профілю успішно збережено.");
    } catch (error) {
      Alert.alert("Помилка", error.message);
    } finally {
      setLoading(false);
    }
  }

  function handleDeleteAccount() {
    Alert.prompt(
      "Видалення акаунту",
      "Введіть пароль для підтвердження видалення",
      async (password) => {
        if (!password) return;
        setLoading(true);
        try {
          const credential = EmailAuthProvider.credential(user.email, password);
          await reauthenticateWithCredential(user, credential);
          await deleteDoc(doc(db, "users", user.uid));
          await deleteUser(user);
        } catch (error) {
          Alert.alert("Помилка", error.message);
        } finally {
          setLoading(false);
        }
      },
      "secure-text"
    );
  }

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Профіль</Text>
      <Text style={styles.email}>{user?.email}</Text>

      {loading ? (
        <ActivityIndicator size="large" style={styles.loader} />
      ) : (
        <>
          <TextInput
            style={styles.input}
            placeholder="Ім'я"
            value={name}
            onChangeText={setName}
          />

          <TextInput
            style={styles.input}
            placeholder="Вік"
            value={age}
            onChangeText={setAge}
            keyboardType="numeric"
          />

          <TextInput
            style={styles.input}
            placeholder="Місто"
            value={city}
            onChangeText={setCity}
          />

          <Button title="Зберегти дані" onPress={handleSave} />
        </>
      )}

      <TouchableOpacity style={styles.signOutButton} onPress={signOut}>
        <Text style={styles.signOutText}>Вийти з акаунту</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.deleteButton} onPress={handleDeleteAccount}>
        <Text style={styles.deleteText}>Видалити акаунт</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    paddingHorizontal: 24,
    paddingVertical: 40,
    gap: 12,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 4,
  },
  email: {
    fontSize: 14,
    color: "#888",
    textAlign: "center",
    marginBottom: 16,
  },
  loader: {
    marginVertical: 32,
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
  },
  signOutButton: {
    marginTop: 16,
    padding: 14,
    borderRadius: 8,
    backgroundColor: "#f0f0f0",
    alignItems: "center",
  },
  signOutText: {
    fontSize: 16,
    color: "#333",
  },
  deleteButton: {
    marginTop: 8,
    padding: 14,
    borderRadius: 8,
    backgroundColor: "#ffe5e5",
    alignItems: "center",
  },
  deleteText: {
    fontSize: 16,
    color: "#cc0000",
    fontWeight: "600",
  },
});
