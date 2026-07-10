import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Image,
  Alert
} from "react-native";

export default function Login({ navigation }) {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {

    if (!email || !password) {
      Alert.alert("Error", "Please fill in all fields");
      return;
    }
    navigation.navigate("Home", {
  user: {
    name: name || email.split("@")[0],
    email: email,
    phone: ""
  }});

    
  };

  return (
    <View style={styles.container}>

      <Image
        source={{
          uri: "https://cdn-icons-png.flaticon.com/512/201/201623.png"
        }}
        style={styles.logo}
      />

      <Text style={styles.title}>
        Emirates Fly
      </Text>

      <Text style={styles.subtitle}>
        Welcome Back
      </Text>

      <TextInput
        placeholder="Email"
        style={styles.input}
        value={email}
        onChangeText={setEmail}
      />

      <TextInput
        placeholder="Password"
        secureTextEntry
        style={styles.input}
        value={password}
        onChangeText={setPassword}
      />

      <TouchableOpacity
        style={styles.loginBtn}
        onPress={handleLogin}
      >
        <Text style={styles.btnText}>
          Login
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        onPress={() =>
          navigation.navigate("Signup")
        }
      >
        <Text style={styles.signupText}>
          Don't have an account? Sign Up
        </Text>
      </TouchableOpacity>

    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    justifyContent: "center",
    padding: 25,
    backgroundColor: "#F8FAFC"
  },

  logo: {
    width: 110,
    height: 110,
    alignSelf: "center",
    marginBottom: 20
  },

  title: {
    fontSize: 30,
    fontWeight: "bold",
    color: "#D71920",
    textAlign: "center"
  },

  subtitle: {
    fontSize: 18,
    color: "#666",
    textAlign: "center",
    marginBottom: 30
  },

  input: {
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 12,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: "#ddd"
  },

  loginBtn: {
    backgroundColor: "#D71920",
    padding: 16,
    borderRadius: 12,
    marginTop: 10
  },

  btnText: {
    color: "#fff",
    textAlign: "center",
    fontWeight: "bold",
    fontSize: 16
  },

  signupText: {
    textAlign: "center",
    marginTop: 20,
    color: "#D71920",
    fontWeight: "600"
  }

});