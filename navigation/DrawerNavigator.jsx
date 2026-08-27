import React from "react";
import { createDrawerNavigator } from "@react-navigation/drawer";
import { Ionicons } from "@expo/vector-icons";
import TabNavigator from "./TabNavigator";
import Settings from "../screens/Settings";
import HelpSupport from "../screens/HelpSupport";
import Logout from "../screens/Logout";

const Drawer = createDrawerNavigator();

export default function DrawerNavigator() {
  return (
    <Drawer.Navigator
      screenOptions={{
        headerStyle: { backgroundColor: "#ffffff" },
        headerTintColor: "#212121",
        headerTitleStyle: { fontWeight: "700" },
        drawerActiveTintColor: "#3B4CCA",
        drawerInactiveTintColor: "#5F6368",
        drawerActiveBackgroundColor: "#EEF0FF",
        drawerLabelStyle: { fontSize: 15, fontWeight: "500" }
      }}
    >
      <Drawer.Screen
        name="Pokedex"
        component={TabNavigator}
        options={{
          drawerIcon: ({ color, size }) => (
            <Ionicons name="apps" size={size} color={color} />
          )
        }}
      />
      <Drawer.Screen
        name="Settings"
        component={Settings}
        options={{
          drawerIcon: ({ color, size }) => (
            <Ionicons name="settings" size={size} color={color} />
          )
        }}
      />
      <Drawer.Screen
        name="Help & Support"
        component={HelpSupport}
        options={{
          drawerIcon: ({ color, size }) => (
            <Ionicons name="help-circle" size={size} color={color} />
          )
        }}
      />
      <Drawer.Screen
        name="Logout"
        component={Logout}
        options={{
          drawerIcon: ({ color, size }) => (
            <Ionicons name="log-out" size={size} color={color} />
          )
        }}
      />
    </Drawer.Navigator>
  );
}
