import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { Ionicons } from "@expo/vector-icons";
import { useLocalSearchParams, useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import { ActivityIndicator, FlatList, StyleSheet, TouchableOpacity, View } from "react-native";
import { fetchClientClaims } from "../services/api";

interface Claim {
  ClaimID: number;
  PolicyNumber: string;
  Status: string;
  Date: string;
}

export default function MyClaims() {
  const router = useRouter();
  const { clientId } = useLocalSearchParams<{ clientId: string }>();
  const [claims, setClaims] = useState<Claim[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!clientId) return;
    const loadClaims = async () => {
      try {
        const clientClaims = await fetchClientClaims(Number(clientId));
        setClaims(clientClaims);
      } catch (err) {
        console.error("Error fetching claims:", err);
      } finally {
        setLoading(false);
      }
    };
    loadClaims();
  }, [clientId]);

  if (loading) {
    return (
      <ThemedView style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#007AFF" />
        <ThemedText>Loading claims...</ThemedText>
      </ThemedView>
    );
  }

  return (
    <ThemedView style={styles.container}>
      {/* Back Button */}
      <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
        <Ionicons name="chevron-back" size={20} color="#fff" />
        <ThemedText style={styles.backText}>Back</ThemedText>
      </TouchableOpacity>

      {claims.length === 0 ? (
        <ThemedText style={styles.emptyText}>No claims found for this client.</ThemedText>
      ) : (
        <FlatList
          data={claims}
          keyExtractor={(item) => item.ClaimID.toString()}
          renderItem={({ item }) => (
            <View style={styles.claimCard}>
              <ThemedText style={styles.claimText}>Policy: {item.PolicyNumber}</ThemedText>
              <ThemedText style={styles.claimText}>Status: {item.Status}</ThemedText>
              <ThemedText style={styles.claimText}>Date: {new Date(item.Date).toLocaleDateString()}</ThemedText>
            </View>
          )}
          contentContainerStyle={{ paddingBottom: 16 }}
        />
      )}
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: "#fff" },
  loadingContainer: { flex: 1, justifyContent: "center", alignItems: "center" },
  emptyText: { fontSize: 16, textAlign: "center", marginTop: 20, color: "#666" },
  claimCard: { padding: 16, borderRadius: 10, backgroundColor: "#f8f9fa", marginBottom: 12 },
  claimText: { fontSize: 14, color: "#1a1a1a", marginBottom: 4 },
  backButton: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#007AFF",
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 12,
    marginBottom: 16,
  },
  backText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
    marginLeft: 6,
  },
});
