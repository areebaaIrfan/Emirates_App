import React from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from "react-native";

export default function ConfirmBooking({ route, navigation }) {
  const {
    name,
    passport,
    email,
    seat,
    fromCity,
    toCity,
    date,
    bookingId,
  } = route.params;

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>✈️ Booking Confirmed</Text>

      <View style={styles.card}>
        <Text style={styles.label}>Booking ID</Text>
        <Text style={styles.value}>{bookingId}</Text>

        <Text style={styles.label}>Passenger</Text>
        <Text style={styles.value}>{name}</Text>

        <Text style={styles.label}>Passport</Text>
        <Text style={styles.value}>{passport}</Text>

        <Text style={styles.label}>Email</Text>
        <Text style={styles.value}>{email}</Text>

        <Text style={styles.label}>Route</Text>
        <Text style={styles.value}>
          {fromCity} → {toCity}
        </Text>

        <Text style={styles.label}>Date</Text>
        <Text style={styles.value}>{date}</Text>

        <Text style={styles.label}>Seat</Text>
        <Text style={styles.value}>{seat}</Text>

        <Text style={styles.label}>Flight</Text>
        <Text style={styles.value}>EK-202</Text>
      </View>

      <TouchableOpacity
        style={styles.homeButton}
        onPress={() => navigation.navigate("Home")}
      >
        <Text style={styles.buttonText}>🏠 Take to Home</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: "#EEF2F7",
    padding: 20,
    justifyContent: "center",
  },

  title: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#D71920",
    textAlign: "center",
    marginBottom: 20,
  },

  card: {
    backgroundColor: "#fff",
    padding: 20,
    borderRadius: 15,
    marginBottom: 20,
  },

  label: {
    fontWeight: "bold",
    color: "#666",
    marginTop: 10,
  },

  value: {
    fontSize: 16,
    marginBottom: 5,
  },

  homeButton: {
    backgroundColor: "#1E40AF",
    padding: 15,
    borderRadius: 12,
  },

  buttonText: {
    color: "#fff",
    textAlign: "center",
    fontWeight: "bold",
  },
});