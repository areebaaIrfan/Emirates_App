import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert
} from "react-native";

export default function CustomerFeedback() {

  const [name, setName] = useState("");
  const [rating, setRating] = useState("");
  const [feedback, setFeedback] = useState("");

  const submitFeedback = () => {

    if (!name || !rating || !feedback) {
      Alert.alert("Error", "Please fill all fields");
      return;
    }

    Alert.alert(
      "Thank You!",
      "Your feedback has been submitted successfully."
    );

    setName("");
    setRating("");
    setFeedback("");
  };

  return (
    <View style={styles.container}>

      <Text style={styles.title}>
        Customer Feedback
      </Text>

      <TextInput
        style={styles.input}
        placeholder="Your Name"
        value={name}
        onChangeText={setName}
      />

      <TextInput
        style={styles.input}
        placeholder="Rating (1-5)"
        keyboardType="numeric"
        value={rating}
        onChangeText={setRating}
      />

      <TextInput
        style={styles.feedbackBox}
        placeholder="Write your feedback..."
        multiline
        value={feedback}
        onChangeText={setFeedback}
      />

      <TouchableOpacity
        style={styles.button}
        onPress={submitFeedback}
      >
        <Text style={styles.buttonText}>
          Submit Feedback
        </Text>
      </TouchableOpacity>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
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
    borderRadius: 12,
    padding: 15,
    marginBottom: 15
  },

  feedbackBox: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 15,
    height: 140,
    textAlignVertical: "top",
    marginBottom: 20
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