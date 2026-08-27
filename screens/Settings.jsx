import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function Settings() {
  return (
    <View style={styles.container}>
      <Ionicons name="settings" size={48} color="#3B4CCA" />
      <Text style={styles.title}>Configurações</Text>
      <Text style={styles.paragraph}>
        Aqui você poderá ajustar as preferências do aplicativo, como tema,
        notificações e idioma.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#ffffff",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 30
  },
  title: {
    fontSize: 20,
    fontWeight: "700",
    color: "#212121",
    marginTop: 16,
    marginBottom: 10
  },
  paragraph: {
    fontSize: 14,
    color: "#5F6368",
    textAlign: "center",
    lineHeight: 20
  }
});
