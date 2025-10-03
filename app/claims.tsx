// app/claims.tsx
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import React, { useCallback, useEffect, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  RefreshControl,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import colors from "../constants/colors";
import { Claim, fetchClaims } from "../services/api";

export default function ClaimsScreen() {
  const router = useRouter();
  const [claims, setClaims] = useState<Claim[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Load claims
  const loadClaims = async () => {
    try {
      setError(null);
      const data = await fetchClaims(); // ✅ Use correct fetch function
      setClaims(data);
    } catch (err) {
      console.error("Error fetching claims:", err);
      setError("Failed to fetch claims");
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    loadClaims();
  }, []);

  const handleRefresh = useCallback(() => {
    setRefreshing(true);
    loadClaims();
  }, []);

  // Loading state
  if (loading) {
    return (
      <LinearGradient
        colors={[colors.bgPrimary1, colors.bgPrimary2]}
        style={styles.center}
      >
        <ActivityIndicator size="large" color={colors.white} />
        <Text style={styles.loadingText}>Loading claims...</Text>
      </LinearGradient>
    );
  }

  // Error state
  if (error) {
    return (
      <LinearGradient
        colors={[colors.bgPrimary1, colors.bgPrimary2]}
        style={styles.center}
      >
        <Text style={styles.error}>{error}</Text>
        <TouchableOpacity
          style={styles.retryButton}
          onPress={() => loadClaims()}
        >
          <Text style={styles.retryText}>Try Again</Text>
        </TouchableOpacity>
        <TouchableOpacity
          style={[styles.retryButton, { marginTop: 12 }]}
          onPress={() => router.replace("/")}
        >
          <Text style={styles.retryText}>Go Back Home</Text>
        </TouchableOpacity>
      </LinearGradient>
    );
  }

  // Main screen
  return (
    <LinearGradient
      colors={[colors.bgPrimary1, colors.bgPrimary2]}
      style={styles.container}
    >
      <Text style={styles.header}>Claims</Text>

      <FlatList
        data={claims}
        keyExtractor={(item) => item.ClaimID.toString()}
        renderItem={({ item }) => (
          <View style={styles.claimCard}>
            <Ionicons
              name="document-text-outline"
              size={22}
              color={colors.primary}
              style={{ marginRight: 10 }}
            />
            <View>
              <Text style={styles.claimText}>Claim #{item.ClaimID}</Text>
              <Text style={styles.claimSub}>Status: {item.Status}</Text>
              <Text style={styles.claimSub}>
                Created: {new Date(item.CreatedAt).toLocaleDateString()}
              </Text>
            </View>
          </View>
        )}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={handleRefresh} />
        }
        ListEmptyComponent={
          <Text style={styles.emptyText}>No claims found.</Text>
        }
        contentContainerStyle={{ paddingBottom: 16 }}
      />
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  header: {
    fontSize: 24,
    fontWeight: "bold",
    color: colors.white,
    marginBottom: 20,
    textAlign: "center",
  },
  claimCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.white,
    padding: 14,
    borderRadius: 12,
    marginBottom: 12,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 3 },
    shadowRadius: 4,
    elevation: 3,
  },
  claimText: { fontSize: 16, fontWeight: "600", color: colors.dark },
  claimSub: { fontSize: 14, color: colors.gray },
  emptyText: { textAlign: "center", color: colors.white, marginTop: 20 },
  center: { flex: 1, justifyContent: "center", alignItems: "center" },
  loadingText: { marginTop: 10, color: colors.white },
  error: { color: "red", textAlign: "center", marginBottom: 15 },
  retryButton: {
    backgroundColor: colors.success,
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 8,
  },
  retryText: { color: colors.white, fontWeight: "bold" },
});
