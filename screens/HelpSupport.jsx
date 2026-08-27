import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function HelpSupport() {
  return (
    <View style={styles.container}>
      <Ionicons name="help-circle" size={48} color="#3B4CCA" />
      <Text style={styles.title}>Ajuda e Suporte</Text>
      <Text style={styles.paragraph}>
        Precisa de ajuda? Entre em contato com nossa equipe de suporte ou
        consulte as perguntas frequentes sobre o uso do aplicativo.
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
