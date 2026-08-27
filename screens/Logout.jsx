import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function Logout() {
  return (
    <View style={styles.container}>
      <Ionicons name="log-out" size={48} color="#FF5A5F" />
      <Text style={styles.title}>Sair</Text>
      <Text style={styles.paragraph}>
        Tem certeza que deseja sair da sua conta?
      </Text>
      <TouchableOpacity style={styles.button}>
        <Text style={styles.buttonText}>Confirmar saída</Text>
      </TouchableOpacity>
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
    lineHeight: 20,
    marginBottom: 20
  },
  button: {
    backgroundColor: "#FF5A5F",
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 20
  },
  buttonText: {
    color: "#ffffff",
    fontWeight: "700",
    fontSize: 14
  }
});
