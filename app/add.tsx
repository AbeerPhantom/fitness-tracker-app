
import React, { useState, useContext } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView } from "react-native";
import { useRouter } from "expo-router";
import { ExercisesContext } from "../context/ExercisesContext";

export default function AddExercise() {
  const router = useRouter();
  const { addExercise } = useContext(ExercisesContext);

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState("");

  const handleSubmit = async () => {
    if (!title.trim()) return alert("Enter a valid title");

    await addExercise({
      title,
      description,
      image: image.trim() ? image : undefined,
    });

    router.push("/");
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.heading}>Add New Exercise</Text>

      <TextInput
        placeholder="Exercise Title"
        value={title}
        onChangeText={setTitle}
        style={styles.input}
      />

      <TextInput
        placeholder="Description"
        value={description}
        onChangeText={setDescription}
        multiline
        style={[styles.input, { height: 100 }]}
      />

      <TextInput
        placeholder="Image URL (optional)"
        value={image}
        onChangeText={setImage}
        style={styles.input}
      />

      <TouchableOpacity onPress={handleSubmit} style={styles.btn}>
        <Text style={styles.btnText}>Add Exercise</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => router.back()} style={[styles.btn, { backgroundColor: "#777" }]}>
        <Text style={styles.btnText}>Cancel</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 20 },
  heading: { fontSize: 22, fontWeight: "bold", marginBottom: 20 },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 12,
    borderRadius: 10,
    marginBottom: 15,
  },
  btn: {
    backgroundColor: "#007aff",
    padding: 14,
    borderRadius: 10,
    marginTop: 10,
  },
  btnText: { color: "white", textAlign: "center", fontWeight: "600" },
});
