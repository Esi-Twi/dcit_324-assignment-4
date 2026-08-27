import React from "react";
import { View, Text, Image, TouchableOpacity, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";

const typeColors = {
  grass: "#78C850",
  poison: "#A040A0",
  fire: "#F08030",
  water: "#6890F0",
  bug: "#A8B820",
  normal: "#A8A878",
  electric: "#F8D030",
  ground: "#E0C068",
  fairy: "#EE99AC",
  fighting: "#C03028",
  psychic: "#F85888",
  rock: "#B8A038",
  ghost: "#705898",
  ice: "#98D8D8",
  dragon: "#7038F8",
  dark: "#705848",
  steel: "#B8B8D0",
  flying: "#A890F0"
};

export default function PokemonCard({
  name,
  image,
  number,
  types,
  isFavorite,
  onFavorite,
  onPress
}) {
  const primaryType = types && types.length > 0 ? types[0] : "normal";
  const backgroundColor = typeColors[primaryType] || "#A8A878";

  return (
    <TouchableOpacity
      style={[styles.card, { backgroundColor }]}
      activeOpacity={0.85}
      onPress={onPress}
    >
      <View style={styles.info}>
        <Text style={styles.number}>N°{number}</Text>
        <Text style={styles.name}>{name}</Text>
        <View style={styles.typesRow}>
          {types &&
            types.map((type) => (
              <View key={type} style={styles.typeBadge}>
                <Text style={styles.typeText}>{type}</Text>
              </View>
            ))}
        </View>
      </View>

      <View style={styles.imageWrapper}>
        <TouchableOpacity style={styles.favoriteButton} onPress={onFavorite}>
          <Ionicons
            name={isFavorite ? "heart" : "heart-outline"}
            size={18}
            color={isFavorite ? "#FF5A5F" : "#ffffff"}
          />
        </TouchableOpacity>
        <Image source={{ uri: image }} style={styles.image} resizeMode="contain" />
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    borderRadius: 20,
    marginBottom: 14,
    padding: 16,
    alignItems: "center",
    justifyContent: "space-between",
    shadowColor: "#000000",
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 3
  },
  info: {
    flex: 1,
    paddingRight: 10
  },
  number: {
    fontSize: 12,
    color: "#ffffff",
    opacity: 0.85,
    marginBottom: 2
  },
  name: {
    fontSize: 18,
    fontWeight: "700",
    color: "#ffffff",
    marginBottom: 8
  },
  typesRow: {
    flexDirection: "row",
    flexWrap: "wrap"
  },
  typeBadge: {
    backgroundColor: "rgba(255,255,255,0.3)",
    borderRadius: 12,
    paddingHorizontal: 10,
    paddingVertical: 3,
    marginRight: 6,
    marginBottom: 4
  },
  typeText: {
    fontSize: 11,
    color: "#ffffff",
    fontWeight: "600",
    textTransform: "capitalize"
  },
  imageWrapper: {
    width: 80,
    height: 80,
    alignItems: "center",
    justifyContent: "center"
  },
  favoriteButton: {
    position: "absolute",
    top: -6,
    right: -6,
    zIndex: 1,
    backgroundColor: "rgba(0,0,0,0.15)",
    borderRadius: 14,
    padding: 4
  },
  image: {
    width: 80,
    height: 80
  }
});
