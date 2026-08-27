import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  TextInput,
  FlatList,
  ActivityIndicator,
  TouchableOpacity,
  Modal,
  StyleSheet
} from "react-native";
import { Ionicons } from "@expo/vector-icons";
import PokemonCard from "../components/PokemonCard";

const sortOptions = [
  { key: "asc", label: "Menor número" },
  { key: "desc", label: "Maior número" },
  { key: "az", label: "A-Z" },
  { key: "za", label: "Z-A" }
];

export default function Home({ navigation }) {
  const [pokemonList, setPokemonList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [search, setSearch] = useState("");
  const [favorites, setFavorites] = useState({});
  const [sortOrder, setSortOrder] = useState("asc");
  const [sortModalVisible, setSortModalVisible] = useState(false);

  useEffect(() => {
    fetchPokemon();
  }, []);

  const fetchPokemon = async () => {
    try {
      setLoading(true);
      setError(false);
      const response = await fetch(
        "https://pokeapi.co/api/v2/pokemon?limit=40"
      );
      if (!response.ok) {
        throw new Error("Failed request");
      }
      const data = await response.json();
      const details = await Promise.all(
        data.results.map(async (item) => {
          const res = await fetch(item.url);
          const detail = await res.json();
          return {
            id: detail.id,
            name: detail.name,
            image:
              detail.sprites.other["official-artwork"].front_default ||
              detail.sprites.front_default,
            types: detail.types.map((t) => t.type.name)
          };
        })
      );
      setPokemonList(details);
    } catch (err) {
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  const toggleFavorite = (id) => {
    setFavorites((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const getFilteredList = () => {
    let list = pokemonList.filter((p) =>
      p.name.toLowerCase().includes(search.toLowerCase())
    );
    if (sortOrder === "asc") {
      list = [...list].sort((a, b) => a.id - b.id);
    } else if (sortOrder === "desc") {
      list = [...list].sort((a, b) => b.id - a.id);
    } else if (sortOrder === "az") {
      list = [...list].sort((a, b) => a.name.localeCompare(b.name));
    } else if (sortOrder === "za") {
      list = [...list].sort((a, b) => b.name.localeCompare(a.name));
    }
    return list;
  };

  const currentSortLabel =
    sortOptions.find((option) => option.key === sortOrder)?.label ||
    "Menor número";

  if (loading) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color="#3B4CCA" />
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.centered}>
        <Text style={styles.errorText}>
          Não foi possível carregar os Pokémon. Tente novamente.
        </Text>
        <TouchableOpacity style={styles.retryButton} onPress={fetchPokemon}>
          <Text style={styles.retryText}>Tentar novamente</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.openDrawer()}>
          <Ionicons name="menu" size={26} color="#212121" />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Pokédex</Text>
        <View style={{ width: 26 }} />
      </View>

      <View style={styles.searchBar}>
        <Ionicons name="search" size={18} color="#9AA0A6" />
        <TextInput
          style={styles.searchInput}
          placeholder="Procurar Pokémon..."
          placeholderTextColor="#9AA0A6"
          value={search}
          onChangeText={setSearch}
        />
      </View>

      <View style={styles.filterRow}>
        <View style={styles.filterPill}>
          <Text style={styles.filterText}>Todos os tipos</Text>
          <Ionicons name="chevron-down" size={16} color="#ffffff" />
        </View>
        <TouchableOpacity
          style={styles.sortPill}
          onPress={() => setSortModalVisible(true)}
        >
          <Text style={styles.sortText}>{currentSortLabel}</Text>
          <Ionicons name="chevron-down" size={16} color="#ffffff" />
        </TouchableOpacity>
      </View>

      <FlatList
        data={getFilteredList()}
        keyExtractor={(item) => item.id.toString()}
        contentContainerStyle={styles.listContent}
        renderItem={({ item }) => (
          <PokemonCard
            name={item.name}
            image={item.image}
            number={String(item.id).padStart(3, "0")}
            types={item.types}
            isFavorite={!!favorites[item.id]}
            onFavorite={() => toggleFavorite(item.id)}
            onPress={() =>
              navigation.navigate("PokemonDetails", { id: item.id })
            }
          />
        )}
      />

      <Modal
        transparent
        visible={sortModalVisible}
        animationType="fade"
        onRequestClose={() => setSortModalVisible(false)}
      >
        <TouchableOpacity
          style={styles.modalOverlay}
          activeOpacity={1}
          onPress={() => setSortModalVisible(false)}
        >
          <View style={styles.modalBox}>
            <Text style={styles.modalTitle}>Selecione a ordem</Text>
            {sortOptions.map((option) => (
              <TouchableOpacity
                key={option.key}
                style={styles.modalOption}
                onPress={() => {
                  setSortOrder(option.key);
                  setSortModalVisible(false);
                }}
              >
                <Text style={styles.modalOptionText}>{option.label}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </TouchableOpacity>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#ffffff",
    paddingHorizontal: 18,
    paddingTop: 55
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
    textAlign: "center",
    marginBottom: 16
  },
  retryButton: {
    backgroundColor: "#3B4CCA",
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 20
  },
  retryText: {
    color: "#ffffff",
    fontWeight: "600"
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 16
  },
  headerTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: "#212121"
  },
  searchBar: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F2F2F2",
    borderRadius: 24,
    paddingHorizontal: 16,
    paddingVertical: 10,
    marginBottom: 14
  },
  searchInput: {
    flex: 1,
    marginLeft: 8,
    fontSize: 14,
    color: "#212121"
  },
  filterRow: {
    flexDirection: "row",
    marginBottom: 16
  },
  filterPill: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#212121",
    borderRadius: 18,
    paddingHorizontal: 14,
    paddingVertical: 8,
    marginRight: 10
  },
  sortPill: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#212121",
    borderRadius: 18,
    paddingHorizontal: 14,
    paddingVertical: 8
  },
  filterText: {
    color: "#ffffff",
    fontSize: 13,
    fontWeight: "600",
    marginRight: 6
  },
  sortText: {
    color: "#ffffff",
    fontSize: 13,
    fontWeight: "600",
    marginRight: 6
  },
  listContent: {
    paddingBottom: 30
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.5)",
    alignItems: "center",
    justifyContent: "center"
  },
  modalBox: {
    width: "80%",
    backgroundColor: "#1C1C1E",
    borderRadius: 20,
    paddingVertical: 20,
    paddingHorizontal: 16
  },
  modalTitle: {
    color: "#ffffff",
    fontSize: 15,
    fontWeight: "600",
    textAlign: "center",
    marginBottom: 14
  },
  modalOption: {
    backgroundColor: "#2C2C2E",
    borderRadius: 14,
    paddingVertical: 14,
    alignItems: "center",
    marginBottom: 10
  },
  modalOptionText: {
    color: "#ffffff",
    fontSize: 14,
    fontWeight: "500"
  }
});
