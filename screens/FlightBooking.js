import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from "react-native";

export default function FlightBooking({ navigation }) {
  const [name, setName] = useState("");
  const [passport, setPassport] = useState("");
  const [email, setEmail] = useState("");
  const [seat, setSeat] = useState("");
  const [fromCity, setFromCity] = useState("");
  const [toCity, setToCity] = useState("");
  const [date, setDate] = useState("");

  const generateBookingId = () => {
    return "EK" + Math.floor(100000 + Math.random() * 900000);
  };

  const handleBooking = () => {
    if (
      !name ||
      !passport ||
      !email ||
      !seat ||
      !fromCity ||
      !toCity ||
      !date
    ) {
      alert("Please fill all fields");
      return;
    }

    const bookingId = generateBookingId();

    navigation.navigate("ConfirmBooking", {
      name,
      passport,
      email,
      seat,
      fromCity,
      toCity,
      date,
      bookingId,
    });
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Flight Booking</Text>

      <TextInput
        style={styles.input}
        placeholder="Passenger Name"
        value={name}
        onChangeText={setName}
      />

      <TextInput
        style={styles.input}
        placeholder="Passport Number"
        value={passport}
        onChangeText={setPassport}
      />

      <TextInput
        style={styles.input}
        placeholder="Email Address"
        value={email}
        onChangeText={setEmail}
      />

      <TextInput
        style={styles.input}
        placeholder="From City (e.g. Lahore)"
        value={fromCity}
        onChangeText={setFromCity}
      />

      <TextInput
        style={styles.input}
        placeholder="To City (e.g. Dubai)"
        value={toCity}
        onChangeText={setToCity}
      />

      <TextInput
        style={styles.input}
        placeholder="Date (YYYY-MM-DD)"
        value={date}
        onChangeText={setDate}
      />

      <Text style={styles.hint}>
        📅 Date format: YYYY-MM-DD (e.g. 2026-06-17)
      </Text>

      <TextInput
        style={styles.input}
        placeholder="Preferred Seat (e.g. 12A)"
        value={seat}
        onChangeText={setSeat}
      />

      <TouchableOpacity
        style={styles.button}
        onPress={handleBooking}
      >
        <Text style={styles.buttonText}>
          Confirm Booking
        </Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: "#EEF2F7",
    padding: 20,
  },

  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#D71920",
    marginBottom: 20,
    textAlign: "center",
  },

  input: {
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 12,
    marginBottom: 12,
  },

  hint: {
    fontSize: 12,
    color: "gray",
    marginBottom: 10,
  },

  button: {
    backgroundColor: "#D71920",
    padding: 15,
    borderRadius: 12,
    marginTop: 10,
  },

  buttonText: {
    color: "#fff",
    textAlign: "center",
    fontWeight: "bold",
  },
});