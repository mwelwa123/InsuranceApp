import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { Ionicons } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter } from "expo-router";
import React, { useEffect, useRef, useState } from "react";
import {
    ActivityIndicator,
    Animated,
    Easing,
    FlatList,
    Modal,
    Platform,
    RefreshControl,
    StyleSheet,
    TextInput,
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
  const [filteredClients, setFilteredClients] = useState<Client[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [searchModalVisible, setSearchModalVisible] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [fadeAnim] = useState(new Animated.Value(0));
  const [scrollY] = useState(new Animated.Value(0));
  const [cardScales] = useState(new Map());
  const router = useRouter();
  const flatListRef = useRef<FlatList>(null);

  const loadClients = async () => {
    try {
      const data = await fetchClients();
      setClients(data);
      setFilteredClients(data);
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

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 300,
      easing: Easing.out(Easing.ease),
      useNativeDriver: true,
    }).start();
  }, [fadeAnim]);

  const onRefresh = () => {
    setRefreshing(true);
    loadClients();
  };

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    if (query.trim() === "") {
      setFilteredClients(clients);
    } else {
      const filtered = clients.filter(
        (client) =>
          `${client.FirstName} ${client.LastName}`
            .toLowerCase()
            .includes(query.toLowerCase()) ||
          client.ClientID.toString().includes(query) ||
          client.Email.toLowerCase().includes(query.toLowerCase())
      );
      setFilteredClients(filtered);
    }
  };

  const clearSearch = () => {
    setSearchQuery("");
    setFilteredClients(clients);
  };

  const openSearchModal = () => {
    setSearchModalVisible(true);
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 200,
      useNativeDriver: true,
    }).start();
  };

  const closeSearchModal = () => {
    Animated.timing(fadeAnim, {
      toValue: 0,
      duration: 200,
      useNativeDriver: true,
    }).start(() => setSearchModalVisible(false));
    setSearchQuery("");
    setFilteredClients(clients);
  };

  const navigateToClientDetails = (clientId: string) => {
    try {
      router.push({
        pathname: "/ClientDetails",
        params: { clientId },
      });
    } catch (err) {
      console.error("Navigation to ClientDetails failed:", err);
    }
  };

  const navigateToAddClient = () => {
    try {
      router.push("/AddClient");
    } catch (err) {
      console.error("Navigation to AddClient failed:", err);
    }
  };

  const handleCardPressIn = (clientId: number) => {
    if (!cardScales.has(clientId)) {
      cardScales.set(clientId, new Animated.Value(1));
    }
    Animated.spring(cardScales.get(clientId), {
      toValue: 0.95,
      friction: 8,
      tension: 40,
      useNativeDriver: true,
    }).start();
  };

  const handleCardPressOut = (clientId: number) => {
    if (cardScales.has(clientId)) {
      Animated.spring(cardScales.get(clientId), {
        toValue: 1,
        friction: 8,
        tension: 40,
        useNativeDriver: true,
      }).start();
    }
  };

  const headerShadow = scrollY.interpolate({
    inputRange: [0, 10],
    outputRange: [0, 0.2],
    extrapolate: "clamp",
  });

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
        <Ionicons name="person-outline" size={64} color="#666" />
        <ThemedText style={styles.emptyText}>No clients found</ThemedText>
        <TouchableOpacity
          style={styles.retryButton}
          onPress={loadClients}
          accessibilityRole="button"
          accessibilityLabel="Retry loading clients"
        >
          <ThemedText style={styles.retryButtonText}>Try Again</ThemedText>
        </TouchableOpacity>
      </ThemedView>
    );
  }

  return (
    <ThemedView style={styles.container}>
      {/* Header */}
      <Animated.View
        style={[
          styles.header,
          { opacity: fadeAnim, shadowOpacity: headerShadow },
        ]}
      >
        <LinearGradient
          colors={["#ffffff", "#f8f9fa"]}
          style={styles.headerGradient}
        >
          <TouchableOpacity
            onPress={() => router.back()}
            accessibilityRole="button"
            accessibilityLabel="Go back"
          >
            <Ionicons name="arrow-back" size={24} color="#007AFF" />
          </TouchableOpacity>
          <ThemedText style={styles.headerTitle}>Clients</ThemedText>
          <TouchableOpacity
            onPress={openSearchModal}
            accessibilityRole="button"
            accessibilityLabel="Search clients"
          >
            <Ionicons name="search" size={24} color="#007AFF" />
          </TouchableOpacity>
        </LinearGradient>
      </Animated.View>

      {/* Client List */}
      <FlatList
        ref={flatListRef}
        data={filteredClients}
        keyExtractor={(item) => item.ClientID.toString()}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            tintColor="#007AFF"
          />
        }
        renderItem={({ item }) => {
          if (!cardScales.has(item.ClientID)) {
            cardScales.set(item.ClientID, new Animated.Value(1));
          }
          return (
            <Animated.View
              style={[
                styles.clientCard,
                { transform: [{ scale: cardScales.get(item.ClientID) || 1 }] },
              ]}
            >
              <TouchableOpacity
                activeOpacity={0.7}
                onPress={() => navigateToClientDetails(item.ClientID.toString())}
                onPressIn={() => handleCardPressIn(item.ClientID)}
                onPressOut={() => handleCardPressOut(item.ClientID)}
                accessibilityRole="button"
                accessibilityLabel={`View client ${item.FirstName} ${item.LastName}`}
              >
                <LinearGradient
                  colors={["#ffffff", "#f8f9fa"]}
                  style={styles.cardGradient}
                >
                  <View style={styles.cardContent}>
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
                      <ThemedText style={styles.Email}>
                        Email: {item.Email}
                      </ThemedText>
                    </View>
                    <Ionicons name="chevron-forward" size={20} color="#666" />
                  </View>
                </LinearGradient>
              </TouchableOpacity>
            </Animated.View>
          );
        }}
        contentContainerStyle={styles.listContent}
        onScroll={Animated.event(
          [{ nativeEvent: { contentOffset: { y: scrollY } } }],
          { useNativeDriver: false }
        )}
      />

      {/* Floating Action Button */}
      <Animated.View style={[styles.fab, { opacity: fadeAnim }]}>
        <TouchableOpacity
          style={styles.fabButton}
          onPress={navigateToAddClient}
          accessibilityRole="button"
          accessibilityLabel="Add new client"
        >
          <Ionicons name="add" size={28} color="#fff" />
        </TouchableOpacity>
      </Animated.View>

      {/* Search Modal */}
      <Modal
        animationType="fade"
        transparent={true}
        visible={searchModalVisible}
        onRequestClose={closeSearchModal}
      >
        <Animated.View style={[styles.modalContainer, { opacity: fadeAnim }]}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <ThemedText style={styles.modalTitle}>Search Clients</ThemedText>
              <TouchableOpacity
                onPress={closeSearchModal}
                accessibilityRole="button"
                accessibilityLabel="Close search"
              >
                <Ionicons name="close" size={24} color="#333" />
              </TouchableOpacity>
            </View>
            <View style={styles.searchInputContainer}>
              <TextInput
                style={styles.searchInput}
                placeholder="Search by name, ID, or Email..."
                value={searchQuery}
                onChangeText={handleSearch}
                autoFocus
                accessibilityLabel="Search clients input"
              />
              {searchQuery.length > 0 && (
                <TouchableOpacity
                  style={styles.clearButton}
                  onPress={clearSearch}
                  accessibilityRole="button"
                  accessibilityLabel="Clear search"
                >
                  <Ionicons name="close-circle" size= {20} color="#666" />
                </TouchableOpacity>
              )}
            </View>
          </View>
        </Animated.View>
      </Modal>
    </ThemedView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: "#ffffff",
  },
  header: {
    marginBottom: 20,
    paddingTop: 8,
    elevation: Platform.OS === "android" ? 8 : 0,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowRadius: 8,
    zIndex: 10,
  },
  headerGradient: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 16,
    borderRadius: 14,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: "700",
    color: "#1a1a1a",
  },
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
  emptyText: {
    marginTop: 12,
    fontSize: 18,
    color: "#666",
  },
  retryButton: {
    marginTop: 16,
    backgroundColor: "#007AFF",
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 12,
    elevation: 3,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },
  retryButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
  listContent: {
    paddingBottom: 80,
  },
  clientCard: {
    marginBottom: 12,
    borderRadius: 14,
    overflow: "hidden",
    elevation: Platform.OS === "android" ? 3 : 0,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  cardGradient: {
    padding: 20,
    borderRadius: 14,
  },
  cardContent: {
    flexDirection: "row",
    alignItems: "center",
  },
  icon: {
    marginRight: 16,
  },
  clientInfo: {
    flex: 1,
  },
  name: {
    fontSize: 18,
    fontWeight: "600",
    color: "#1a1a1a",
    marginBottom: 4,
  },
  id: {
    fontSize: 14,
    color: "#666",
    marginBottom: 2,
  },
  Email: {
    fontSize: 14,
    color: "#666",
  },
  fab: {
    position: "absolute",
    bottom: 24,
    right: 24,
  },
  fabButton: {
    backgroundColor: "#007AFF",
    width: 60,
    height: 60,
    borderRadius: 30,
    justifyContent: "center",
    alignItems: "center",
    elevation: Platform.OS === "android" ? 5 : 0,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
  },
  modalContainer: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    justifyContent: "center",
    alignItems: "center",
  },
  modalContent: {
    backgroundColor: "#ffffff",
    borderRadius: 14,
    padding: 20,
    width: "90%",
    maxWidth: 400,
  },
  modalHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 16,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: "600",
    color: "#1a1a1a",
  },
  searchInputContainer: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 10,
    paddingHorizontal: 12,
  },
  searchInput: {
    flex: 1,
    padding: 12,
    fontSize: 16,
    color: "#333",
  },
  clearButton: {
    padding: 8,
  },
});

export default ClientsScreen;