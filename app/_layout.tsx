
import { Stack } from "expo-router";
import React from "react";
import { ExercisesProvider } from "../context/ExercisesContext";

export default function RootLayout() {
  return (
    <ExercisesProvider>
      <Stack screenOptions={{ headerShown: false }} />
    </ExercisesProvider>
  );
}
