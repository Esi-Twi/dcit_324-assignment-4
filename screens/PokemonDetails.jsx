import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  Image,
  ActivityIndicator,
  TouchableOpacity,
  StyleSheet
} from "react-native";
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

export default function PokemonDetails({ route, navigation }) {
  const { id } = route.params;
  const [pokemon, setPokemon] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    fetchDetails();
  }, [id]);

  const fetchDetails = async () => {
    try {
      setLoading(true);
      setError(false);
      const response = await fetch(
        `https://pokeapi.co/api/v2/pokemon/${id}`
      );
      if (!response.ok) {
        throw new Error("Failed request");
      }
      const data = await response.json();
      setPokemon(data);
    } catch (err) {
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color="#3B4CCA" />
      </View>
    );
  }

  if (error || !pokemon) {
    return (
      <View style={styles.centered}>
        <Text style={styles.errorText}>
          Não foi possível carregar os detalhes deste Pokémon.
        </Text>
      </View>
    );
  }

  const primaryType = pokemon.types[0]?.type.name || "normal";
  const backgroundColor = typeColors[primaryType] || "#A8A878";

  return (
    <View style={styles.container}>
      <View style={[styles.topSection, { backgroundColor }]}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Ionicons name="arrow-back" size={24} color="#ffffff" />
        </TouchableOpacity>
        <Text style={styles.number}>N°{String(pokemon.id).padStart(3, "0")}</Text>
        <Text style={styles.name}>{pokemon.name}</Text>
        <View style={styles.typesRow}>
          {pokemon.types.map((t) => (
            <View key={t.type.name} style={styles.typeBadge}>
              <Text style={styles.typeText}>{t.type.name}</Text>
            </View>
          ))}
        </View>
        <Image
          source={{
            uri: pokemon.sprites.other["official-artwork"].front_default
          }}
          style={styles.image}
          resizeMode="contain"
        />
      </View>

      <View style={styles.infoSection}>
        <View style={styles.infoBox}>
          <Ionicons name="resize" size={20} color="#3B4CCA" />
          <Text style={styles.infoLabel}>Altura</Text>
          <Text style={styles.infoValue}>{pokemon.height / 10} m</Text>
        </View>
        <View style={styles.infoBox}>
          <Ionicons name="barbell" size={20} color="#3B4CCA" />
          <Text style={styles.infoLabel}>Peso</Text>
          <Text style={styles.infoValue}>{pokemon.weight / 10} kg</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#ffffff"
  },
  centered: {
    flex: 1,
    backgroundColor: "#ffffff",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 24
  },
  errorText: {
    fontSize: 15,
    color: "#5F6368",
    textAlign: "center"
  },
  topSection: {
    paddingTop: 55,
    paddingHorizontal: 20,
    paddingBottom: 30,
    borderBottomLeftRadius: 32,
    borderBottomRightRadius: 32,
    alignItems: "center"
  },
  backButton: {
    alignSelf: "flex-start",
    marginBottom: 10
  },
  number: {
    color: "#ffffff",
    fontSize: 13,
    opacity: 0.85
  },
  name: {
    color: "#ffffff",
    fontSize: 26,
    fontWeight: "700",
    textTransform: "capitalize",
    marginBottom: 10
  },
  typesRow: {
    flexDirection: "row",
    marginBottom: 10
  },
  typeBadge: {
    backgroundColor: "rgba(255,255,255,0.3)",
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 5,
    marginHorizontal: 5
  },
  typeText: {
    color: "#ffffff",
    fontSize: 12,
    fontWeight: "600",
    textTransform: "capitalize"
  },
  image: {
    width: 200,
    height: 200,
    marginTop: 10
  },
  infoSection: {
    flexDirection: "row",
    justifyContent: "space-around",
    marginTop: 30,
    paddingHorizontal: 20
  },
  infoBox: {
    backgroundColor: "#F5F5F5",
    borderRadius: 18,
    paddingVertical: 18,
    paddingHorizontal: 26,
    alignItems: "center",
    width: "42%"
  },
  infoLabel: {
    fontSize: 13,
    color: "#5F6368",
    marginTop: 6
  },
  infoValue: {
    fontSize: 16,
    fontWeight: "700",
    color: "#212121",
    marginTop: 4
  }
});
