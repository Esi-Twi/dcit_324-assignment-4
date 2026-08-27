import React from "react";
import { View, Text, ScrollView, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function About() {
  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.iconWrapper}>
        <Ionicons name="information-circle" size={48} color="#3B4CCA" />
      </View>
      <Text style={styles.title}>Sobre o App</Text>
      <Text style={styles.paragraph}>
        Este aplicativo foi criado para explorar o universo Pokémon usando
        dados em tempo real da PokeAPI. Você pode navegar pela lista completa
        de Pokémon, visualizar detalhes como tipo, altura e peso, e favoritar
        os seus preferidos.
      </Text>
      <Text style={styles.paragraph}>
        Desenvolvido com React Native e Expo, o app consome informações
        diretamente da API pública e gratuita PokeAPI, garantindo dados
        sempre atualizados.
      </Text>
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Versão</Text>
        <Text style={styles.cardValue}>1.0.0</Text>
      </View>
      <View style={styles.card}>
        <Text style={styles.cardTitle}>Fonte de dados</Text>
        <Text style={styles.cardValue}>PokeAPI</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#ffffff"
  },
  content: {
    paddingHorizontal: 24,
    paddingTop: 60,
    paddingBottom: 40,
    alignItems: "center"
  },
  iconWrapper: {
    marginBottom: 16
  },
  title: {
    fontSize: 22,
    fontWeight: "700",
    color: "#212121",
    marginBottom: 16
  },
  paragraph: {
    fontSize: 14,
    color: "#5F6368",
    textAlign: "center",
    lineHeight: 20,
    marginBottom: 16
  },
  card: {
    width: "100%",
    backgroundColor: "#F5F5F5",
    borderRadius: 16,
    paddingVertical: 14,
    paddingHorizontal: 18,
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 10
  },
  cardTitle: {
    fontSize: 14,
    color: "#5F6368",
    fontWeight: "600"
  },
  cardValue: {
    fontSize: 14,
    color: "#212121",
    fontWeight: "700"
  }
});
