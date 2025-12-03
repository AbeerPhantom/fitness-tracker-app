
import React, { useContext } from "react";
import { View, Text, Image, TouchableOpacity, StyleSheet, ScrollView } from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { ExercisesContext } from "../../context/ExercisesContext";

export default function ExerciseDetail() {
  const { id } = useLocalSearchParams();
  const router = useRouter();

  const { getExerciseById, toggleCompleted, deleteExercise } =
    useContext(ExercisesContext);

  const ex = getExerciseById(id as string);

  if (!ex)
    return (
      <View style={styles.center}>
        <Text>Exercise not found</Text>
      </View>
    );

  return (
    <ScrollView contentContainerStyle={styles.container}>
      {ex.image ? (
        <Image source={{ uri: ex.image }} style={styles.image} />
      ) : null}

      <Text style={styles.title}>{ex.title}</Text>
      <Text style={styles.description}>{ex.description}</Text>

      <TouchableOpacity
        style={[styles.btn, { backgroundColor: ex.completed ? "#ff9500" : "#28a745" }]}
        onPress={() => toggleCompleted(ex.id)}
      >
        <Text style={styles.btnText}>
          {ex.completed ? "Mark Incomplete" : "Mark Completed"}
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.btn, { backgroundColor: "red" }]}
        onPress={() => {
          deleteExercise(ex.id);
          router.push("/");
        }}
      >
        <Text style={styles.btnText}>Delete Exercise</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.btn, { backgroundColor: "#007aff" }]}
        onPress={() => router.push("/")}
      >
        <Text style={styles.btnText}>Back to Home</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20, alignItems: "center" },
  image: { width: "100%", height: 220, borderRadius: 10, marginBottom: 20 },
  title: { fontSize: 24, fontWeight: "bold", marginBottom: 10 },
  description: { fontSize: 16, color: "#444", marginBottom: 20 },
  btn: {
    width: "100%",
    padding: 14,
    borderRadius: 10,
    marginVertical: 6,
  },
  btnText: { color: "white", textAlign: "center", fontWeight: "600" },
  center: { flex: 1, justifyContent: "center", alignItems: "center" },
});
