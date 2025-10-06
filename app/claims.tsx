import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import React, { useCallback, useEffect, useState } from "react";
import { ActivityIndicator, FlatList, RefreshControl, StyleSheet, TouchableOpacity, View } from "react-native";
import { fetchClaims } from "../services/api";

interface Claim {
  ClaimID: number;
  Status: string;
  CreatedAt: string;
}

export default function Claims() {
  const [claims, setClaims] = useState<Claim[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const loadData = useCallback(async () => {
    try {
      setRefreshing(true);
      const data = await fetchClaims();
      setClaims(data);
    } catch (err) {
      console.error("Error fetching claims:", err);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  if (loading) {
    return (
      <ThemedView style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#007AFF" />
        <ThemedText style={styles.loadingText}>Loading Claims...</ThemedText>
      </ThemedView>
    );
  }

  return (
    <ThemedView style={styles.container}>
      <ThemedText style={styles.header}>Claims</ThemedText>

      {claims.length > 0 ? (
        <FlatList
          data={claims}
          keyExtractor={(item) => item.ClaimID.toString()}
          refreshControl={<RefreshControl refreshing={refreshing} onRefresh={loadData} tintColor="#007AFF" />}
          renderItem={({ item }) => (
            <LinearGradient
              colors={["#ffffff", "#f8f9fa"]}
              style={styles.claimCard}
            >
              <TouchableOpacity activeOpacity={0.8}>
                <View style={styles.claimContent}>
                  <Ionicons name="document-text-outline" size={28} color="#007AFF" />
                  <View style={styles.claimInfo}>
                    <ThemedText style={styles.claimId}>Claim #{item.ClaimID}</ThemedText>
                    <ThemedText style={styles.status}>Status: {item.Status}</ThemedText>
                    <ThemedText style={styles.date}>
                      Created: {new Date(item.CreatedAt).toLocaleDateString()}
                    </ThemedText>
                  </View>
                  <Ionicons name="chevron-forward" size={20} color="#666" />
                </View>
              </TouchableOpacity>
            </LinearGradient>
          )}
          contentContainerStyle={styles.listContent}
        />
      ) : (
        <View style={styles.emptyContainer}>
          <Ionicons name="document-outline" size={64} color="#999" />
          <ThemedText style={styles.emptyText}>No claims found</ThemedText>
        </View>
      )}
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: "#ffffff",
  },
  header: {
    fontSize: 22,
    fontWeight: "700",
    color: "#1a1a1a",
    marginBottom: 16,
  },
  claimCard: {
    borderRadius: 12,
    padding: 16,
    marginBottom: 10,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 4,
    elevation: 3,
  },
  claimContent: {
    flexDirection: "row",
    alignItems: "center",
  },
  claimInfo: {
    flex: 1,
    marginLeft: 12,
  },
  claimId: {
    fontSize: 16,
    fontWeight: "600",
    color: "#1a1a1a",
  },
  status: {
    fontSize: 14,
    color: "#666",
    marginTop: 4,
  },
  date: {
    fontSize: 13,
    color: "#888",
    marginTop: 2,
  },
  listContent: {
    paddingBottom: 20,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  emptyText: {
    marginTop: 10,
    color: "#777",
    fontSize: 16,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  loadingText: {
    marginTop: 10,
    color: "#666",
    fontSize: 16,
  },
});
