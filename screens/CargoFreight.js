import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ScrollView
} from "react-native";

export default function CargoFreight() {

  const [sender, setSender] = useState("");
  const [receiver, setReceiver] = useState("");
  const [weight, setWeight] = useState("");
  const [destination, setDestination] = useState("");

  const submitCargo = () => {

    if (!sender || !receiver || !weight || !destination) {
      Alert.alert("Error", "Please fill all fields");
      return;
    }

    // SUCCESS ALERT
    Alert.alert(
      "Success",
      "Cargo was submitted successfully!"
    );

    // RESET FORM
    setSender("");
    setReceiver("");
    setWeight("");
    setDestination("");
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>

      <Text style={styles.title}>
        Cargo & Freight
      </Text>

      <TextInput
        style={styles.input}
        placeholder="Sender Name"
        value={sender}
        onChangeText={setSender}
      />

      <TextInput
        style={styles.input}
        placeholder="Receiver Name"
        value={receiver}
        onChangeText={setReceiver}
      />

      <TextInput
        style={styles.input}
        placeholder="Cargo Weight (KG)"
        value={weight}
        onChangeText={setWeight}
        keyboardType="numeric"
      />

      <TextInput
        style={styles.input}
        placeholder="Destination"
        value={destination}
        onChangeText={setDestination}
      />

      <TouchableOpacity
        style={styles.button}
        onPress={submitCargo}
      >
        <Text style={styles.buttonText}>
          Submit Cargo Request
        </Text>
      </TouchableOpacity>

    </ScrollView>
  );
}

const styles = StyleSheet.create({

  container: {
    flexGrow: 1,
    padding: 20,
    backgroundColor: "#F8FAFC"
  },

  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#D71920",
    marginBottom: 20
  },

  input: {
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 12,
    marginBottom: 15
  },

  button: {
    backgroundColor: "#D71920",
    padding: 15,
    borderRadius: 12
  },

  buttonText: {
    color: "#fff",
    textAlign: "center",
    fontWeight: "bold"
  }

});