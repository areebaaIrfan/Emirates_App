import React from "react";
import { View, Text, StyleSheet, Image, FlatList } from "react-native";

export default function Profile({ user }) {

  const flights = [
    {
      id: "1",
      route: "Karachi → Dubai",
      date: "12 Jan 2026",
      status: "Completed"
    },
    {
      id: "2",
      route: "Dubai → London",
      date: "25 Jan 2026",
      status: "Upcoming"
    },
    {
      id: "3",
      route: "Dubai → Paris",
      date: "10 Feb 2026",
      status: "Cancelled"
    }
  ];

  return (
    <View style={styles.container}>

      {/* PROFILE IMAGE */}
      <Image
        source={{
          uri: "https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
        }}
        style={styles.image}
      />

      {/* USER INFO */}
      <Text style={styles.name}>
        {user?.name || "Guest User"}
      </Text>

      <Text style={styles.info}>
        Email: {user?.email || "Not Available"}
      </Text>

      <Text style={styles.info}>
        Phone: {user?.phone || "Not Provided"}
      </Text>

      <Text style={styles.badge}>
        ✈ Emirates Skywards Member
      </Text>

      {/* SECTION TITLE */}
      <Text style={styles.sectionTitle}>
        Flight History
      </Text>

      {/* HORIZONTAL FLIGHT CARDS */}
      <FlatList
        data={flights}
        horizontal
        showsHorizontalScrollIndicator={false}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ paddingVertical: 10 }}
        renderItem={({ item }) => (
          <View style={styles.flightCard}>

            <Text style={styles.route}>
              {item.route}
            </Text>

            <Text style={styles.date}>
              {item.date}
            </Text>

            <View
              style={[
                styles.statusBadge,
                item.status === "Completed"
                  ? { backgroundColor: "#DCFCE7" }
                  : item.status === "Upcoming"
                  ? { backgroundColor: "#FEE2E2" }
                  : { backgroundColor: "#E5E7EB" }
              ]}
            >
              <Text
                style={[
                  styles.statusText,
                  item.status === "Completed"
                    ? { color: "#16A34A" }
                    : item.status === "Upcoming"
                    ? { color: "#D71920" }
                    : { color: "#6B7280" }
                ]}
              >
                {item.status}
              </Text>
            </View>

          </View>
        )}
      />

    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#F8FAFC",
    alignItems: "center"
  },

  image: {
    width: 120,
    height: 120,
    marginTop: 20
  },

  name: {
    fontSize: 26,
    fontWeight: "bold",
    marginTop: 15,
    color: "#D71920"
  },

  info: {
    fontSize: 16,
    marginTop: 6,
    color: "#334155"
  },

  badge: {
    marginTop: 10,
    fontSize: 14,
    fontWeight: "600",
    color: "#0F172A"
  },

  sectionTitle: {
    fontSize: 20,
    fontWeight: "bold",
    marginTop: 25,
    alignSelf: "flex-start",
    color: "#1E293B"
  },

  flightCard: {
    width: 220,
    backgroundColor: "#fff",
    padding: 18,
    borderRadius: 18,
    marginRight: 12,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 4
  },

  route: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#0F172A"
  },

  date: {
    fontSize: 13,
    color: "#64748B",
    marginTop: 5
  },

  statusBadge: {
    alignSelf: "flex-start",
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20,
    marginTop: 10
  },

  statusText: {
    fontSize: 12,
    fontWeight: "600"
  }

});