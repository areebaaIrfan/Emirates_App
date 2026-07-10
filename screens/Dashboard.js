import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  ScrollView,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function Dashboard({ navigation }) {
  const [flights, setFlights] = useState([]);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/posts")
      .then((response) => response.json())
      .then((data) => setFlights(data.slice(0, 5)))
      .catch((error) => console.log(error));
  }, []);

  const services = [
    { title: "Search Flight", icon: "search", screen: "FlightSearching" },
    { title: "Cancel Flight", icon: "close-circle", screen: "FlightCancelling" },
    { title: "Feedback", icon: "chatbox", screen: "CustomerFeedback" },
    { title: "Cargo", icon: "cube", screen: "CargoFreight" },
  ];

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.scrollContent}
      showsVerticalScrollIndicator={false}
    >
      {/* Header */}
      <Text style={styles.heading}>Emirates Fly</Text>

      <Text style={styles.subHeading}>Fly Better With Emirates</Text>

      {/* Hero Card */}
      <View style={styles.heroCard}>
        <View>
          <Text style={styles.heroTitle}>Welcome Aboard ✈️</Text>
          <Text style={styles.heroText}>
            Book flights, manage trips, track cargo and stay updated with the latest airline news.
          </Text>
        </View>

        <Ionicons name="airplane" size={50} color="#FFFFFF" />
      </View>

      {/* Services */}
      <Text style={styles.sectionTitle}>Services</Text>

      <View style={styles.serviceContainer}>
        {services.map((item, index) => (
          <TouchableOpacity
            key={index}
            style={styles.card}
            activeOpacity={0.8}
            onPress={() => navigation.navigate(item.screen)}
          >
            <View style={styles.iconContainer}>
              <Ionicons name={item.icon} size={30} color="#D71920" />
            </View>

            <Text style={styles.cardText}>{item.title}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {/* News Section */}
      <Text style={styles.newsTitle}>Latest Updates</Text>

      <FlatList
        data={flights}
        scrollEnabled={false}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.newsCard}>
            <Text style={styles.newsHeading}>{item.title}</Text>
            <Text style={styles.newsBody}>{item.body}</Text>
          </View>
        )}
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#EEF2F7",
  },

  scrollContent: {
    paddingHorizontal: 16,
    paddingBottom: 30,
  },

  heading: {
    fontSize: 32,
    fontWeight: "bold",
    color: "#D71920",
    marginTop: 20,
  },

  subHeading: {
    fontSize: 16,
    color: "#64748B",
    marginBottom: 20,
  },

  heroCard: {
    backgroundColor: "#D71920",
    borderRadius: 24,
    padding: 22,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 25,
    shadowColor: "#D71920",
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 8,
  },

  heroTitle: {
    color: "#FFFFFF",
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 8,
  },

  heroText: {
    color: "#FEE2E2",
    fontSize: 14,
    width: "80%",
    lineHeight: 20,
  },

  sectionTitle: {
    fontSize: 22,
    fontWeight: "700",
    color: "#1E293B",
    marginBottom: 15,
  },

  serviceContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },

  card: {
    width: "48%",
    backgroundColor: "#FFFFFF",
    borderRadius: 22,
    paddingVertical: 22,
    alignItems: "center",
    marginBottom: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 5,
  },

  iconContainer: {
    width: 65,
    height: 65,
    borderRadius: 32.5,
    backgroundColor: "#FFF1F2",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 12,
  },

  cardText: {
    fontSize: 15,
    fontWeight: "600",
    color: "#334155",
  },

  newsTitle: {
    fontSize: 22,
    fontWeight: "700",
    color: "#1E293B",
    marginTop: 10,
    marginBottom: 15,
  },

  newsCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    padding: 18,
    marginBottom: 14,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.08,
    shadowRadius: 6,
    elevation: 4,
  },

  newsHeading: {
    fontSize: 16,
    fontWeight: "700",
    color: "#0F172A",
    marginBottom: 8,
    textTransform: "capitalize",
  },

  newsBody: {
    fontSize: 14,
    color: "#64748B",
    lineHeight: 20,
  },
});