import { Ionicons } from "@expo/vector-icons";
import { Stack, useRouter } from "expo-router";
import React from "react";
import { TouchableOpacity } from "react-native";

export default function Layout() {
  const router = useRouter();

  return (
    <Stack
      screenOptions={{
        headerStyle: { backgroundColor: "#006837" },
        headerTintColor: "#fff",
        //headerBackTitleVisible: false,
        headerLeft: () => (
          <TouchableOpacity onPress={() => router.replace("/")}>
            <Ionicons name="arrow-back" size={24} color="#fff" style={{ marginLeft: 10 }} />
          </TouchableOpacity>
        ),
      }}
    />
  );
}
