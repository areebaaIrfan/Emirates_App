import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Ionicons } from "@expo/vector-icons";

import Login from "./screens/Login";
import Signup from "./screens/Signup";
import Dashboard from "./screens/Dashboard";
import FlightBooking from "./screens/FlightBooking";
import Profile from "./screens/Profile";
import Settings from "./screens/Settings";
import FlightSearching from "./screens/FlightSearching";
import FlightDetails from "./screens/FlightDetails";
import FlightCancelling from "./screens/FlightCancelling";
import CustomerFeedback from "./screens/CustomerFeedback";
import CargoFreight from "./screens/CargoFreight";
import ConfirmBooking from "./screens/ConfirmBooking"

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();

function BottomTabs({ route }) {

  const user = route?.params?.user;

  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: "#D71920",
        tabBarInactiveTintColor: "gray",

        tabBarIcon: ({ color, size }) => {
          let iconName;

          if (route.name === "Dashboard")
            iconName = "home-outline";
          else if (route.name === "Booking")
            iconName = "airplane-outline";
          else if (route.name === "Profile")
            iconName = "person-outline";
          else if (route.name === "Settings")
            iconName = "settings-outline";

          return (
            <Ionicons
              name={iconName}
              size={size}
              color={color}
            />
          );
        },
      })}
    >
      <Tab.Screen
        name="Dashboard"
        component={Dashboard}
      />
      <Tab.Screen
        name="Booking"
        component={FlightBooking}
      />
      
      <Tab.Screen name="Profile">
        {(props) => <Profile {...props} user={user} />}
      </Tab.Screen>

      <Tab.Screen
        name="Settings"
        component={Settings}
      />
    </Tab.Navigator>
  );
}

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator>

        <Stack.Screen
          name="Login"
          component={Login}
          options={{ headerShown: false }}
        />

        <Stack.Screen
          name="Signup"
          component={Signup}
          options={{ headerShown: false }}
        />

        <Stack.Screen
          name="Home"
          component={BottomTabs}
          options={{ headerShown: false }}
        />

        <Stack.Screen
          name="FlightSearching"
          component={FlightSearching}
        />

        <Stack.Screen
          name="FlightDetails"
          component={FlightDetails}
        />

        <Stack.Screen
          name="FlightCancelling"
          component={FlightCancelling}
        />

        <Stack.Screen
          name="CustomerFeedback"
          component={CustomerFeedback}
        />

        <Stack.Screen
          name="CargoFreight"
          component={CargoFreight}
        />

        <Stack.Screen
         name="ConfirmBooking"
         component={ConfirmBooking}
         />

      </Stack.Navigator>
    </NavigationContainer>
  );
}