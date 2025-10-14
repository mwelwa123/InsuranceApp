import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useLocalSearchParams, useRouter } from "expo-router";
import React, { useCallback, useEffect, useState } from "react";
import {
  ActivityIndicator,
  Animated,
  Dimensions,
  Easing,
  FlatList,
  Image,
  Platform,
  RefreshControl,
  StyleSheet,
  TouchableOpacity,
  View,
} from "react-native";
import { fetchClientDetails } from "../services/api";

interface Client {
  ClientID: number;
  FirstName: string;
  LastName: string;
  Email: string;
  Phone: string;
  DateOfBirth: string;
  Policies?: Policy[];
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
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [fadeAnim] = useState(new Animated.Value(0));
  const [backScale] = useState(new Animated.Value(1));
  const [addClaimScale] = useState(new Animated.Value(1));
  const [policyScales] = useState(new Map());

  const loadData = useCallback(async () => {
    if (!clientId) return;
    try {
      setRefreshing(true);
      const clientData = await fetchClientDetails(Number(clientId));
      setClient(clientData);
    } catch (err) {
      console.error("Error fetching client details:", err);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, [clientId]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 300,
      easing: Easing.out(Easing.ease),
      useNativeDriver: true,
    }).start();
  }, [fadeAnim]);

  const handleButtonPressIn = (scale: Animated.Value) => {
    Animated.spring(scale, {
      toValue: 0.95,
      friction: 8,
      tension: 40,
      useNativeDriver: true,
    }).start();
  };

  const handleButtonPressOut = (scale: Animated.Value) => {
    Animated.spring(scale, {
      toValue: 1,
      friction: 8,
      tension: 40,
      useNativeDriver: true,
    }).start();
  };

  const handlePolicyPressIn = (policyId: number) => {
    if (!policyScales.has(policyId)) {
      policyScales.set(policyId, new Animated.Value(1));
    }
    Animated.spring(policyScales.get(policyId), {
      toValue: 0.95,
      friction: 8,
      tension: 40,
      useNativeDriver: true,
    }).start();
  };

  const handlePolicyPressOut = (policyId: number) => {
    if (policyScales.has(policyId)) {
      Animated.spring(policyScales.get(policyId), {
        toValue: 1,
        friction: 8,
        tension: 40,
        useNativeDriver: true,
      }).start();
    }
  };

  const navigateToAddClaim = () => {
    try {
      router.push({
        pathname: "selectClaim",
        params: { clientId },
      });
    } catch (err) {
      console.error("Navigation to Select Claim failed:", err);
    }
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
        <Ionicons name="person-outline" size={64} color="#666" />
        <ThemedText style={styles.emptyText}>Client not found</ThemedText>
        <Animated.View style={[styles.retryButtonContainer, { transform: [{ scale: backScale }] }]}>
          <TouchableOpacity
            onPress={loadData}
            onPressIn={() => handleButtonPressIn(backScale)}
            onPressOut={() => handleButtonPressOut(backScale)}
            style={styles.retryButton}
            accessibilityRole="button"
            accessibilityLabel="Retry loading client details"
          >
            <LinearGradient
              colors={["#007AFF", "#0056b3"]}
              style={styles.buttonGradient}
            >
              <ThemedText style={styles.retryButtonText}>Try Again</ThemedText>
            </LinearGradient>
          </TouchableOpacity>
        </Animated.View>
      </ThemedView>
    );
  }

  return (
    <ThemedView style={styles.container}>
      {/* Header */}
      <Animated.View style={[styles.header, { opacity: fadeAnim }]}>
        <LinearGradient colors={["#ffffff", "#f8f9fa"]} style={styles.headerGradient}>
          <View style={styles.headerContent}>
            <Animated.View style={{ transform: [{ scale: backScale }] }}>
              <TouchableOpacity
                style={styles.backButton}
                onPress={() => router.back()}
                onPressIn={() => handleButtonPressIn(backScale)}
                onPressOut={() => handleButtonPressOut(backScale)}
                accessibilityRole="button"
                accessibilityLabel="Go back"
              >
                <LinearGradient colors={["#666", "#555"]} style={styles.buttonGradient}>
                  <Ionicons name="chevron-back" size={20} color="#fff" />
                  <ThemedText style={styles.backText}>Back</ThemedText>
                </LinearGradient>
              </TouchableOpacity>
            </Animated.View>
            <TouchableOpacity
              onPress={() => router.push(`/MyClaims?clientId=${client?.ClientID}`)}
              style={styles.headerButton}
              accessibilityRole="button"
              accessibilityLabel="View my claims"
            >
              <LinearGradient colors={["#28a745", "#1e7e34"]} style={styles.buttonGradient}>
                <Ionicons name="list-circle-outline" size={20} color="#fff" />
                <ThemedText style={styles.headerButtonText}>My Claims</ThemedText>
              </LinearGradient>
            </TouchableOpacity>
          </View>
        </LinearGradient>
      </Animated.View>

      {/* Client Card */}
      <Animated.View style={[styles.clientCard, { opacity: fadeAnim, transform: [{ translateY: fadeAnim.interpolate({ inputRange: [0, 1], outputRange: [20, 0] }) }] }]}>
        <LinearGradient colors={["#ffffff", "#f8f9fa"]} style={styles.cardGradient}>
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
      </Animated.View>

      {/* Policies */}
      <ThemedText style={styles.subHeader}>Policies</ThemedText>
      {client.Policies && client.Policies.length > 0 ? (
        <FlatList
          data={client.Policies}
          keyExtractor={(item) => item.PolicyID.toString()}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={loadData} tintColor="#007AFF" />
          }
          renderItem={({ item }) => {
            if (!policyScales.has(item.PolicyID)) {
              policyScales.set(item.PolicyID, new Animated.Value(1));
            }
            return (
              <Animated.View
                style={[
                  styles.policyCard,
                  { transform: [{ scale: policyScales.get(item.PolicyID) || 1 }] },
                ]}
              >
                <TouchableOpacity
                  onPress={() => {
                    if (item.PolicyNumber.startsWith("UL")) {
                      router.push({
                        pathname: "/product-claims-ul",
                        params: { policyId: item.PolicyID.toString() },
                      });
                    } else if (item.PolicyNumber.startsWith("ML")) {
                      router.push({
                        pathname: "/product-claims-mi",
                        params: { policyId: item.PolicyID.toString() },
                      });
                    } else {
                      alert("Unknown policy type");
                    }
                  }}
                  onPressIn={() => handlePolicyPressIn(item.PolicyID)}
                  onPressOut={() => handlePolicyPressOut(item.PolicyID)}
                  accessibilityRole="button"
                  accessibilityLabel={`View policy ${item.PolicyNumber}`}
                >
                  <LinearGradient
                    colors={["#ffffff", "#f8f9fa"]}
                    style={styles.policyGradient}
                  >
                    <View style={styles.policyContent}>
                      <Ionicons
                        name={item.PolicyNumber.startsWith("UL") ? "shield-checkmark-outline" : "car-outline"}
                        size={24}
                        color={item.PolicyNumber.startsWith("UL") ? "#28a745" : "#ff6b6b"}
                      />
                      <View style={styles.policyInfo}>
                        <ThemedText style={styles.policyNumber}>{item.PolicyNumber}</ThemedText>
                        <ThemedText style={styles.policyStatus}>Status: {item.Status}</ThemedText>
                      </View>
                      <Ionicons name="chevron-forward" size={20} color="#666" />
                    </View>
                  </LinearGradient>
                </TouchableOpacity>
              </Animated.View>
            );
          }}
          contentContainerStyle={styles.listContent}
        />
      ) : (
        <Animated.View style={[styles.emptyPolicies, { opacity: fadeAnim }]}>
          <Ionicons name="document-outline" size={48} color="#666" />
          <ThemedText style={styles.emptyText}>No policies found</ThemedText>
        </Animated.View>
      )}

      {/* Add Claim Floating Button */}
      <Animated.View style={[styles.floatingAddClaimContainer, { transform: [{ scale: addClaimScale }] }]}>
        <TouchableOpacity
          onPress={navigateToAddClaim}
          onPressIn={() => handleButtonPressIn(addClaimScale)}
          onPressOut={() => handleButtonPressOut(addClaimScale)}
          style={styles.floatingButton}
          accessibilityRole="button"
          accessibilityLabel="Add new claim"
        >
          <LinearGradient
            colors={["#007AFF", "#0056b3"]}
            style={styles.floatingGradient}
          >
            <Ionicons name="add-circle-outline" size={28} color="#fff" />
            <ThemedText style={styles.floatingLabel}>Add Claim</ThemedText>
          </LinearGradient>
        </TouchableOpacity>
      </Animated.View>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: "#ffffff",
  },
  // Header: Improved alignment and spacing
  header: {
    marginBottom: 16,
    paddingTop: Platform.OS === "ios" ? 44 : 32, // Increased top padding for status bar
    elevation: Platform.OS === "android" ? 8 : 0,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    zIndex: 10,
  },
  headerGradient: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 12,
    borderRadius: 14,
  },
  headerContent: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    width: "100%",
  },
  backButton: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 12,
  },
  backText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
    marginLeft: 6,
  },
  headerButton: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 12,
  },
  headerButtonText: {
    color: "#fff",
    fontSize: 14,
    fontWeight: "600",
    marginLeft: 6,
  },
  buttonGradient: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 12,
  },
  // Client Card: Centered and compact
  clientCard: {
    borderRadius: 14,
    marginBottom: 16,
    overflow: "hidden",
    elevation: Platform.OS === "android" ? 3 : 0,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    width: width - 32, // Responsive width
    alignSelf: "center",
  },
  cardGradient: {
    padding: 16, // Reduced padding for compactness
  },
  cardContent: {
    flexDirection: "row",
    alignItems: "center",
  },
  avatar: {
    width: 56, // Slightly smaller avatar
    height: 56,
    borderRadius: 28,
    marginRight: 12,
  },
  clientInfo: {
    flex: 1,
  },
  name: {
    fontSize: 18, // Slightly smaller for better fit
    fontWeight: "600",
    color: "#1a1a1a",
    marginBottom: 6,
  },
  detail: {
    fontSize: 14,
    color: "#666",
    marginBottom: 4,
  },
  // Policies: Improved spacing and dividers
  subHeader: {
    fontSize: 18,
    fontWeight: "600",
    color: "#1a1a1a",
    marginBottom: 12,
    marginLeft: 8,
  },
  policyCard: {
    marginBottom: 8, // Reduced for tighter list
    borderRadius: 14,
    overflow: "hidden",
    elevation: Platform.OS === "android" ? 3 : 0,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    borderBottomWidth: 1, // Subtle divider
    borderBottomColor: "#eee",
  },
  policyGradient: {
    padding: 12, // Reduced padding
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
    color: "#1a1a1a",
  },
  policyStatus: {
    fontSize: 14,
    color: "#666",
  },
  listContent: {
    paddingBottom: 80, // Ensure space for floating button
  },
  // Loading and Empty States: Centered
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#ffffff",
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
    backgroundColor: "#ffffff",
  },
  emptyPolicies: {
    alignItems: "center",
    marginTop: 24,
    padding: 16,
    backgroundColor: "#ffffff",
  },
  emptyText: {
    marginTop: 12,
    fontSize: 16,
    color: "#666",
  },
  retryButtonContainer: {
    marginTop: 16,
  },
  retryButton: {
    borderRadius: 12,
    overflow: "hidden",
    minWidth: 120, // Ensure sufficient touch target
  },
  retryButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
    paddingVertical: 12,
    paddingHorizontal: 20,
    textAlign: "center",
  },
  // Floating Add Claim Button: More prominent
  floatingAddClaimContainer: {
    position: "absolute",
    bottom: 24, // Slightly higher
    right: 24,
    zIndex: 20,
    elevation: Platform.OS === "android" ? 5 : 0,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
  },
  floatingButton: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 16, // Larger touch target
    paddingVertical: 10,
    borderRadius: 30,
    overflow: "hidden",
  },
  floatingGradient: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 30,
  },
  floatingLabel: {
    color: "#fff",
    fontSize: 14,
    fontWeight: "600",
    marginLeft: 8,
  },
});