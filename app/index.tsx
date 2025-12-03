
import React, { useContext } from "react";
import { View, Text, FlatList, TouchableOpacity, Image, StyleSheet } from "react-native";
import { useRouter } from "expo-router";
import { ExercisesContext } from "../context/ExercisesContext";

export default function HomeScreen() {
  const router = useRouter();
  const { exercises } = useContext(ExercisesContext);

  return (
    <View style={styles.container}>
      <View style={styles.headerRow}>
        <Text style={styles.title}>Fitness Tracker</Text>

        <TouchableOpacity style={styles.addBtn} onPress={() => router.push("/add")}>
          <Text style={styles.addText}>+ Add</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={exercises}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.card}
            onPress={() => router.push(`/exercise/${item.id}`)}
          >
            {item.image ? (
              <Image source={{ uri: item.image }} style={styles.thumb} />
            ) : (
              <View style={[styles.thumb, styles.noImage]}>
                <Text>No Image</Text>
              </View>
            )}

            <View style={{ flex: 1 }}>
              <Text style={styles.cardTitle}>{item.title}</Text>
              <Text numberOfLines={2} style={styles.cardSubtitle}>
                {item.description}
              </Text>
              {item.completed ? (
                <Text style={styles.completed}>✓ Completed</Text>
              ) : null}
            </View>
          </TouchableOpacity>
        )}
        ListEmptyComponent={() => (
          <Text style={{ marginTop: 20 }}>No exercises yet. Tap Add!</Text>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  headerRow: { flexDirection: "row", justifyContent: "space-between" },
  title: { fontSize: 24, fontWeight: "bold" },
  addBtn: {
    backgroundColor: "#007aff",
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 8,
  },
  addText: { color: "white", fontSize: 16 },
  card: {
    backgroundColor: "#f4f4f4",
    padding: 10,
    borderRadius: 12,
    flexDirection: "row",
    marginVertical: 8,
  },
  thumb: { width: 80, height: 80, borderRadius: 10, marginRight: 10 },
  noImage: { backgroundColor: "#ddd", justifyContent: "center", alignItems: "center" },
  cardTitle: { fontSize: 18, fontWeight: "600" },
  cardSubtitle: { fontSize: 14, color: "#555" },
  completed: { color: "green", marginTop: 4, fontWeight: "600" },
});
