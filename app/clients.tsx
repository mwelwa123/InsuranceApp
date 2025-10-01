import React, { useEffect, useState } from "react";
import { ActivityIndicator, FlatList, Text, View } from "react-native";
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
    <View style={{ flex: 1, padding: 16 }}>
      <FlatList
        data={clients}
        keyExtractor={(item) => item.ClientID.toString()}
        renderItem={({ item }) => (
          <View style={{ marginBottom: 12 }}>
            <Text>{item.FirstName} {item.LastName}</Text>
            <Text>{item.Email}</Text>
            <Text>{item.Phone}</Text>
          </View>
        )}
      />
    </View>
  );
};

export default ClientsScreen;
