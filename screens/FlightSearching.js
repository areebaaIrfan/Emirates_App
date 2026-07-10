import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet
} from "react-native";

export default function FlightSearching({ navigation }) {

  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [date, setDate] = useState("");

  const searchFlight = () => {

    navigation.navigate("FlightDetails", {
      from,
      to,
      date
    });

  };

  return (
    <View style={styles.container}>

      <Text style={styles.title}>
        Search Flight
      </Text>

      <TextInput
        placeholder="Departure City"
        style={styles.input}
        value={from}
        onChangeText={setFrom}
      />

      <TextInput
        placeholder="Destination City"
        style={styles.input}
        value={to}
        onChangeText={setTo}
      />

      <TextInput
        placeholder="Travel Date"
        style={styles.input}
        value={date}
        onChangeText={setDate}
      />

      <TouchableOpacity
        style={styles.button}
        onPress={searchFlight}
      >
        <Text style={styles.buttonText}>
          Search
        </Text>
      </TouchableOpacity>

    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: "#F8FAFC",
    padding: 20
  },

  title: {
    fontSize: 25,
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