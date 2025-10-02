import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import React, { useEffect, useState } from "react";
import { ActivityIndicator, FlatList, View } from "react-native";
import { fetchClients } from "../services/api";

interface Client {
  ClientID: number;
  FirstName: string;
  LastName: string;
  Email: string;
  Phone: string;
  DateOfBirth: string;
}

const ClientsScreen = () => {
  const [clients, setClients] = useState<Client[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadClients = async () => {
      try {
        const data = await fetchClients();

        console.log("Fetched clients:", data);

        setClients(data);
      } catch (err) {
        console.error("Error fetching clients:", err);
      } finally {
        setLoading(false);
      }
    };
    loadClients();
  }, []);

  if (loading) return <ActivityIndicator size="large" />;

  return (
    <ThemedView style={{ flex: 1, padding: 16 }}>
      <FlatList
        data={clients}
        showsVerticalScrollIndicator={false}
        keyExtractor={(item) => item.ClientID.toString()}
        renderItem={({ item }) => (
          <View style={{ marginBottom: 12 }}>
            <ThemedText>{item.FirstName} {item.LastName}</ThemedText>
            <ThemedText>{item.Email}</ThemedText>
            <ThemedText>{item.Phone}</ThemedText>
          </View>
        )}
      />
    </ThemedView>
  );
};

export default ClientsScreen;
