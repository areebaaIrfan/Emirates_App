import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  Switch
} from "react-native";

export default function Settings() {

  const [notifications, setNotifications] =
    useState(true);

  const [offers, setOffers] =
    useState(false);

  return (
    <View style={styles.container}>

      <Text style={styles.title}>
        Settings
      </Text>

      <View style={styles.settingRow}>
        <Text style={styles.settingText}>
          Push Notifications
        </Text>

        <Switch
          value={notifications}
          onValueChange={() =>
            setNotifications(!notifications)
          }
        />
      </View>

      <View style={styles.settingRow}>
        <Text style={styles.settingText}>
          Promotional Offers
        </Text>

        <Switch
          value={offers}
          onValueChange={() =>
            setOffers(!offers)
          }
        />
      </View>

      <View style={styles.infoCard}>
        <Text style={styles.infoText}>
          Emirates Fly App v1.0
        </Text>

        <Text style={styles.infoText}>
          Developed for AWP Project
        </Text>
      </View>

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
    marginBottom: 25
  },

  settingRow: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 15,
    marginBottom: 15,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center"
  },

  settingText: {
    fontSize: 16
  },

  infoCard: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 20,
    marginTop: 20
  },

  infoText: {
    fontSize: 15,
    marginBottom: 5
  }

});