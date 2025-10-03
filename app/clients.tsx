import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  RefreshControl,
  StyleSheet,
  TouchableOpacity,
  View,
} from "react-native";
import { fetchClients } from "../services/api";

interface Client {
  ClientID: number;
  FirstName: string;
  LastName: string;
  Email: string;
  Phone: string;
}

const ClientsScreen = () => {
  const [clients, setClients] = useState<Client[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const router = useRouter();

  const loadClients = async () => {
    try {
      const data = await fetchClients();
      setClients(data);
    } catch (err) {
      console.error("Error fetching clients:", err);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    loadClients();
  }, []);

  const onRefresh = () => {
    setRefreshing(true);
    loadClients();
  };

  if (loading) {
    return (
      <ThemedView style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#007AFF" />
        <ThemedText style={styles.loadingText}>Loading Clients...</ThemedText>
      </ThemedView>
    );
  }

  if (clients.length === 0) {
    return (
      <ThemedView style={styles.emptyContainer}>
        <Ionicons name="person-outline" size={64} color="#888" />
        <ThemedText style={styles.emptyText}>No clients found</ThemedText>
        <TouchableOpacity onPress={loadClients} style={styles.retryButton}>
          <ThemedText style={styles.retryButtonText}>Try Again</ThemedText>
        </TouchableOpacity>
      </ThemedView>
    );
  }

  return (
    <ThemedView style={styles.container}>
      {/* Header */}
      <ThemedView style={styles.header}>
        <ThemedText style={styles.headerTitle}>Clients</ThemedText>
        <TouchableOpacity>
          <Ionicons name="search" size={24} color="#007AFF" />
        </TouchableOpacity>
      </ThemedView>

      {/* Client List */}
      <FlatList
        data={clients}
        keyExtractor={(item) => item.ClientID.toString()}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.clientCard}
            activeOpacity={0.8}
            onPress={() =>
              router.push({
                pathname: "/ClientDetails",
                params: { clientId: item.ClientID.toString() },
              })
            }
          >
            <LinearGradient
              colors={["#f8f9fa", "#e9ecef"]}
              style={styles.cardGradient}
            >
              <View style={styles.cardContent}>
                {/* Replace picture with an icon */}
                <Ionicons
                  name="person-circle-outline"
                  size={40}
                  color="#007AFF"
                  style={styles.icon}
                />
                <View style={styles.clientInfo}>
                  <ThemedText style={styles.name}>
                    {item.FirstName} {item.LastName}
                  </ThemedText>
                  <ThemedText style={styles.id}>
                    Client ID: {item.ClientID}
                  </ThemedText>
                </View>
                <Ionicons name="chevron-forward" size={20} color="#888" />
              </View>
            </LinearGradient>
          </TouchableOpacity>
        )}
        contentContainerStyle={styles.listContent}
      />
    </ThemedView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: "#f1f3f5",
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#333",
  },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f1f3f5",
  },
  loadingText: {
    marginTop: 12,
    fontSize: 16,
    color: "#666",
  },
  emptyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f1f3f5",
  },
  emptyText: {
    marginTop: 12,
    fontSize: 18,
    color: "#666",
  },
  retryButton: {
    marginTop: 16,
    backgroundColor: "#007AFF",
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 8,
  },
  retryButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
  listContent: {
    paddingBottom: 16,
  },
  clientCard: {
    marginBottom: 12,
    borderRadius: 12,
    overflow: "hidden",
  },
  cardGradient: {
    padding: 16,
  },
  cardContent: {
    flexDirection: "row",
    alignItems: "center",
  },
  icon: {
    marginRight: 12,
  },
  clientInfo: {
    flex: 1,
  },
  name: {
    fontSize: 18,
    fontWeight: "600",
    color: "#333",
    marginBottom: 4,
  },
  id: {
    fontSize: 14,
    color: "#666",
  },
});

export default ClientsScreen;
