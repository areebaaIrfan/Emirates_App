import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert
} from "react-native";

export default function FlightCancelling() {

  const [bookingId, setBookingId] = useState("");
  const [reason, setReason] = useState("");

  const cancelFlight = () => {

    if (!bookingId || !reason) {
      Alert.alert("Error", "Please complete all fields");
      return;
    }

    Alert.alert(
      "Flight Cancelled",
      `Booking ID ${bookingId} has been cancelled successfully`
    );

    // RESET FORM FIELDS
    setBookingId("");
    setReason("");
  };

  return (
    <View style={styles.container}>

      <Text style={styles.title}>
        Cancel Flight
      </Text>

      <TextInput
        style={styles.input}
        placeholder="Booking ID"
        value={bookingId}
        onChangeText={setBookingId}
      />

      <TextInput
        style={styles.input}
        placeholder="Reason for Cancellation"
        value={reason}
        onChangeText={setReason}
        multiline
      />

      <View style={styles.infoCard}>
        <Text style={styles.infoTitle}>
          Cancellation Policy
        </Text>

        <Text>• Refund available before 24 hours.</Text>
        <Text>• Processing time 5-7 business days.</Text>
        <Text>• Charges may apply depending on fare type.</Text>
      </View>

      <TouchableOpacity
        style={styles.button}
        onPress={cancelFlight}
      >
        <Text style={styles.buttonText}>
          Cancel Booking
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
    fontSize: 28,
    fontWeight: "bold",
    color: "#D71920",
    marginBottom: 20
  },

  input: {
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 12,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: "#ddd"
  },

  infoCard: {
    backgroundColor: "#fff",
    padding: 20,
    borderRadius: 15,
    marginVertical: 20
  },

  infoTitle: {
    fontWeight: "bold",
    fontSize: 18,
    marginBottom: 10
  },

  button: {
    backgroundColor: "#D71920",
    padding: 15,
    borderRadius: 12
  },

  buttonText: {
    color: "#fff",
    textAlign: "center",
    fontWeight: "bold",
    fontSize: 16
  }

});