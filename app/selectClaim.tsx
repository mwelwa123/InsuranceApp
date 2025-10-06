import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import React from "react";
import { StyleSheet, TouchableOpacity, View } from "react-native";

export default function SelectClaimType() {
  const router = useRouter();
  const { clientId, policyId } = useLocalSearchParams<{ clientId?: string; policyId?: string }>();
  console.log("SelectClaimType received clientId:", clientId);
  console.log("SelectClaimType received policyId:", policyId);
  return (
    <ThemedView style={styles.container}>
      <ThemedText style={styles.title}>Select Claim Type</ThemedText>

      <ThemedText style={styles.subtitle}>
        Choose the type of claim you want to file for this policy.
      </ThemedText>

      <View style={styles.cardsContainer}>
        {/* Motor Insurance (MI) */}
        <TouchableOpacity
          style={[styles.card, { backgroundColor: "#eaf4ff" }]}
          onPress={() =>
            router.push({
              pathname: "/product-claims-mi",
              params: { policyId },
            })
          }
        >
          <Ionicons name="car-outline" size={40} color="#007AFF" />
          <ThemedText style={styles.cardTitle}>Motor Insurance Claim</ThemedText>
        </TouchableOpacity>

        {/* Universal Life (UL) */}
        <TouchableOpacity
          style={[styles.card, { backgroundColor: "#f4f9f2" }]}
          onPress={() =>
            router.push({
              pathname: "/product-claims-ul",
              params: { policyId },
            })
          }
        >
          <Ionicons name="shield-checkmark-outline" size={40} color="#28a745" />
          <ThemedText style={styles.cardTitle}>Universal Life Claim</ThemedText>
        </TouchableOpacity>
      </View>

      {/* Back Button */}
      <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
        <Ionicons name="arrow-back-circle-outline" size={28} color="#007AFF" />
        <ThemedText style={styles.backText}>Back</ThemedText>
      </TouchableOpacity>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f1f3f5",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: "700",
    marginBottom: 10,
    color: "#333",
  },
  subtitle: {
    fontSize: 16,
    color: "#666",
    marginBottom: 30,
    textAlign: "center",
  },
  cardsContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: "100%",
  },
  card: {
    flex: 1,
    marginHorizontal: 10,
    borderRadius: 12,
    paddingVertical: 30,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 4,
  },
  cardTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#333",
    marginTop: 10,
    textAlign: "center",
  },
  backButton: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 40,
  },
  backText: {
    fontSize: 16,
    color: "#007AFF",
    fontWeight: "600",
    marginLeft: 8,
  },
});
