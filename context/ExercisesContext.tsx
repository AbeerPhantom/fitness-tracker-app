// context/ExercisesContext.tsx
import React, { createContext, useEffect, useState, ReactNode } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { nanoid } from "nanoid/non-secure";

export type Exercise = {
  id: string;
  title: string;
  description?: string;
  image?: string;
  completed?: boolean;
};

type ContextType = {
  exercises: Exercise[];
  addExercise: (ex: Omit<Exercise, "id">) => Promise<void>;
  toggleCompleted: (id: string) => Promise<void>;
  deleteExercise: (id: string) => Promise<void>;
  getExerciseById: (id: string) => Exercise | undefined;
  reset: () => Promise<void>;
};

const STORAGE_KEY = "fitness_exercises_v1";

export const ExercisesContext = createContext<ContextType>({
  exercises: [],
  addExercise: async () => {},
  toggleCompleted: async () => {},
  deleteExercise: async () => {},
  getExerciseById: () => undefined,
  reset: async () => {},
});

export const ExercisesProvider = ({ children }: { children: ReactNode }) => {
  const [exercises, setExercises] = useState<Exercise[]>([]);

  useEffect(() => {
    (async () => {
      const raw = await AsyncStorage.getItem(STORAGE_KEY);
      if (raw) {
        setExercises(JSON.parse(raw));
      } else {
        const seed: Exercise[] = [
  {
    id: nanoid(),
    title: "Push Ups",
    description: "3 sets of 10 reps. Chest & triceps.",
    image: "https://assets.bodyspec.com/master/static/84de5d68dca6a462b212e9eb96e16ec4/1dc8d/man_doing_push_up.jpg",
  },
  {
    id: nanoid(),
    title: "Squats",
    description: "3 sets of 15 squats.",
    image: "https://i0.wp.com/www.muscleandfitness.com/wp-content/uploads/2019/02/1109-Barbell-Back-Squat-GettyImages-614107160.jpg",
  },
];
        setExercises(seed);
        await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(seed));
      }
    })();
  }, []);

  useEffect(() => {
    AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(exercises));
  }, [exercises]);

  const addExercise = async (ex: Omit<Exercise, "id">) => {
    setExercises((s) => [{ id: nanoid(), ...ex }, ...s]);
  };

  const toggleCompleted = async (id: string) => {
    setExercises((s) => s.map((e) => (e.id === id ? { ...e, completed: !e.completed } : e)));
  };

  const deleteExercise = async (id: string) => {
    setExercises((s) => s.filter((e) => e.id !== id));
  };

  const getExerciseById = (id: string) => exercises.find((e) => e.id === id);

  const reset = async () => {
    setExercises([]);
    await AsyncStorage.removeItem(STORAGE_KEY);
  };

  return (
    <ExercisesContext.Provider
      value={{ exercises, addExercise, toggleCompleted, deleteExercise, getExerciseById, reset }}
    >
      {children}
    </ExercisesContext.Provider>
  );
};
