import { useAuth } from "@/components/context/auth-context";
import { useRouter } from "expo-router";
import { useState } from "react";
import { Alert, Pressable, StyleSheet, Text, TextInput, View } from "react-native";

export default function LoginScreen() {
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")
  const router = useRouter();
  const { login } = useAuth();

  const handleUsernameChange = (text: string) => {
    setUsername(text);
  }

  const handlePasswordChange = (text: string) => {
    setPassword(text);
  }

  const handleLogin = () => {
    try {
      login(username, password);
      router.replace("/(tabs)");
    } catch (error) {
      Alert.alert("Login Failed", (error as Error).message);
    }
  }

  return (
    <View style={styles.container}>
      <Text>Login Screen</Text>
      <View style={styles.inputContainer}>
        <Text style={styles.label}>
          Username:
        </Text>
        <TextInput
          style={styles.input}
          placeholder="Username"
          onChangeText={handleUsernameChange}
        />
      </View>
      <View style={styles.inputContainer}>
        <Text style={styles.label}>
          Password:
        </Text>
        <TextInput
          style={styles.input}
          placeholder="Password"
          secureTextEntry
          onChangeText={handlePasswordChange}
        />
      </View>
      <Pressable style={styles.button} onPress={handleLogin}>
        <Text style={styles.buttonText}>Login</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },
  inputContainer: {
    width: '80%',
    marginTop: 16,
  },
  label: {
    marginTop: 8,
  },
  input: {
    height: 40,
    borderColor: "#00ac70ff",
    borderWidth: 1,
    marginTop: 8,
    paddingHorizontal: 10,
    width: '100%',
  },
  button: {
    marginTop: 20,
    padding: 10,
    backgroundColor: '#00ac70ff',
    width: '80%',
    borderRadius: 5,
    alignItems: 'center',
  },
  buttonText: {
    color: '#FFFFFF',
    textAlign: 'center',
  },
});
