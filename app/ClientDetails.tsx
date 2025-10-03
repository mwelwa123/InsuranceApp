import { useLocalSearchParams, useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import {
  ActivityIndicator,
  FlatList,
  StyleSheet,
  TouchableOpacity,
  View,
  Image,
  Dimensions,
  RefreshControl,
} from "react-native";
import { ThemedView } from "@/components/themed-view";
import { ThemedText } from "@/components/themed-text";
import { LinearGradient } from "expo-linear-gradient";
import { Ionicons } from "@expo/vector-icons";
import { fetchClientDetails } from "../services/api";

interface Client {
  ClientID: number;
  FirstName: string;
  LastName: string;
  Email: string;
  Phone: string;
  DateOfBirth: string;
}

interface Policy {
  PolicyID: number;
  PolicyNumber: string;
  Status: string;
}

const { width } = Dimensions.get("window");

export default function ClientDetails() {
  const router = useRouter();
  const { clientId } = useLocalSearchParams<{ clientId: string }>();
  const [client, setClient] = useState<Client | null>(null);
  const [policies, setPolicies] = useState<Policy[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const loadData = async () => {
    if (!clientId) return;
    try {
      const clientData = await fetchClientDetails(Number(clientId));
      setClient(clientData);
      setPolicies(clientData.Policies || []);
    } catch (err) {
      console.error("Error fetching client details:", err);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    loadData();
  }, [clientId]);

  const onRefresh = () => {
    setRefreshing(true);
    loadData();
  };

  if (loading) {
    return (
      <ThemedView style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#007AFF" />
        <ThemedText style={styles.loadingText}>Loading Client Details...</ThemedText>
      </ThemedView>
    );
  }

  if (!client) {
    return (
      <ThemedView style={styles.emptyContainer}>
        <Ionicons name="person-outline" size={64} color="#888" />
        <ThemedText style={styles.emptyText}>Client not found</ThemedText>
        <TouchableOpacity onPress={loadData} style={styles.retryButton}>
          <ThemedText style={styles.retryButtonText}>Try Again</ThemedText>
        </TouchableOpacity>
      </ThemedView>
    );
  }

  return (
    <ThemedView style={styles.container}>
      {/* Header */}
      <ThemedView style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          activeOpacity={0.8}
          onPress={() => router.back()}
        >
          <Ionicons name="chevron-back" size={20} color="#fff" />
          <ThemedText style={styles.backText}>Back</ThemedText>
        </TouchableOpacity>
        <View style={styles.headerTitleContainer}>
          <Ionicons name="person-circle-outline" size={28} color="#007AFF" style={styles.headerIcon} />
          <ThemedText style={styles.headerTitle}>
            {client.FirstName} {client.LastName}
          </ThemedText>
        </View>
      </ThemedView>

      {/* Client Details Card */}
      <LinearGradient colors={["#ffffff", "#f5f7fa"]} style={styles.clientCard}>
        <View style={styles.cardContent}>
          <Image
            source={{ uri: `https://i.pravatar.cc/150?u=${client.ClientID}` }}
            style={styles.avatar}
          />
          <View style={styles.clientInfo}>
            <ThemedText style={styles.name}>
              {client.FirstName} {client.LastName}
            </ThemedText>
            <ThemedText style={styles.detail}>Email: {client.Email}</ThemedText>
            <ThemedText style={styles.detail}>Phone: {client.Phone}</ThemedText>
            <ThemedText style={styles.detail}>
              DOB: {new Date(client.DateOfBirth).toLocaleDateString()}
            </ThemedText>
          </View>
        </View>
      </LinearGradient>

      {/* Policies Section */}
      <ThemedText style={styles.subHeader}>Policies</ThemedText>
      {policies.length === 0 ? (
        <ThemedView style={styles.emptyPolicies}>
          <Ionicons name="document-outline" size={48} color="#888" />
          <ThemedText style={styles.emptyText}>No policies found</ThemedText>
        </ThemedView>
      ) : (
        <FlatList
          data={policies}
          keyExtractor={(item) => item.PolicyID.toString()}
          showsVerticalScrollIndicator={false}
          refreshControl={<RefreshControl refreshing={refreshing} onRefresh={onRefresh} />}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={styles.policyCard}
              activeOpacity={0.8}
              onPress={() => {
                if (item.PolicyNumber.startsWith("UL")) {
                  router.push(`/product-claims-ul/${item.PolicyID}`);
                } else if (item.PolicyNumber.startsWith("ML")) {
                  router.push(`/product-claims-ml/${item.PolicyID}`);
                } else {
                  alert("Unknown policy type");
                }
              }}
            >
              <LinearGradient colors={["#ffffff", "#f8f9fa"]} style={styles.policyGradient}>
                <View style={styles.policyContent}>
                  <Ionicons
                    name={
                      item.PolicyNumber.startsWith("UL")
                        ? "shield-checkmark-outline"
                        : "car-outline"
                    }
                    size={24}
                    color={item.PolicyNumber.startsWith("UL") ? "#28a745" : "#ff6b6b"}
                  />
                  <View style={styles.policyInfo}>
                    <ThemedText style={styles.policyNumber}>{item.PolicyNumber}</ThemedText>
                    <ThemedText style={styles.policyStatus}>Status: {item.Status}</ThemedText>
                  </View>
                  <Ionicons name="chevron-forward" size={20} color="#888" />
                </View>
              </LinearGradient>
            </TouchableOpacity>
          )}
          contentContainerStyle={styles.listContent}
        />
      )}
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: "#f1f3f5",
  },
  header: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 16,
  },
  backButton: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#007AFF",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },
  backText: {
    color: "#fff",
    fontSize: 14,
    fontWeight: "600",
    marginLeft: 4,
  },
  headerTitleContainer: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
  },
  headerIcon: {
    marginRight: 6,
  },
  headerTitle: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#333",
  },
  clientCard: {
    borderRadius: 12,
    marginBottom: 20,
    overflow: "hidden",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 2,
  },
  cardContent: {
    flexDirection: "row",
    alignItems: "center",
    padding: 16,
  },
  avatar: {
    width: 60,
    height: 60,
    borderRadius: 30,
    marginRight: 16,
  },
  clientInfo: {
    flex: 1,
  },
  name: {
    fontSize: 20,
    fontWeight: "600",
    color: "#333",
    marginBottom: 8,
  },
  detail: {
    fontSize: 14,
    color: "#666",
    marginBottom: 4,
  },
  subHeader: {
    fontSize: 18,
    fontWeight: "600",
    color: "#333",
    marginBottom: 12,
  },
  policyCard: {
    marginBottom: 12,
    borderRadius: 10,
    overflow: "hidden",
  },
  policyGradient: {
    padding: 12,
  },
  policyContent: {
    flexDirection: "row",
    alignItems: "center",
  },
  policyInfo: {
    flex: 1,
    marginLeft: 12,
  },
  policyNumber: {
    fontSize: 16,
    fontWeight: "500",
    color: "#333",
  },
  policyStatus: {
    fontSize: 14,
    color: "#666",
  },
  listContent: {
    paddingBottom: 16,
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
  emptyPolicies: {
    alignItems: "center",
    marginTop: 20,
    padding: 20,
  },
  emptyText: {
    marginTop: 12,
    fontSize: 16,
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
});
