import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet
} from "react-native";

export default function FlightDetails({ route, navigation }) {

  const { from, to, date } = route.params;

  return (
    <View style={styles.container}>

      <Text style={styles.heading}>
        Available Flight
      </Text>

      <View style={styles.card}>

        <Text style={styles.flight}>
          EK-202
        </Text>

        <Text>
          From: {from}
        </Text>

        <Text>
          To: {to}
        </Text>

        <Text>
          Date: {date}
        </Text>

        <Text>
          Time: 10:30 AM
        </Text>

        <Text>
          Price: $450
        </Text>

      </View>

      <TouchableOpacity
        style={styles.button}
       onPress={() =>
  navigation.navigate("Home", {
    screen: "Booking"
  })
}
      >
        <Text style={styles.buttonText}>
          Book Flight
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

  heading: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#D71920",
    marginBottom: 20
  },

  card: {
    backgroundColor: "#fff",
    borderRadius: 15,
    padding: 20,
    marginBottom: 20
  },

  flight: {
    fontSize: 22,
    fontWeight: "bold",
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
    fontWeight: "bold"
  }

});