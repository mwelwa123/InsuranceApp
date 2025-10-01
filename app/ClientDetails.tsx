// clientdetails.tsx
import { useLocalSearchParams, useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import { ActivityIndicator, FlatList, StyleSheet, Text, TouchableOpacity, View } from "react-native";
import colors from "../constants/colors";
import { fetchClientDetails, getPoliciesByClient } from "../services/api";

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
  PolicyType: number;
  Status: string;
}

export default function ClientDetails() {
  const router = useRouter();
  const { clientId } = useLocalSearchParams<{ clientId: string }>();
  const [client, setClient] = useState<Client | null>(null);
  const [policies, setPolicies] = useState<Policy[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      if (!clientId) return;
      try {
        const clientData = await fetchClientDetails(Number(clientId));
        const policiesData = await getPoliciesByClient(Number(clientId));

        setClient(clientData);
        setPolicies(policiesData);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, [clientId]);

  if (loading) return <ActivityIndicator size="large" color={colors.primary} style={{ marginTop: 50 }} />;
  if (!client) return <Text>Client not found.</Text>;

  return (
    <View style={styles.container}>
      <Text style={styles.header}>{client.FirstName} {client.LastName}</Text>
      <Text>Email: {client.Email}</Text>
      <Text>Phone: {client.Phone}</Text>
      <Text>DOB: {new Date(client.DateOfBirth).toLocaleDateString()}</Text>

      <Text style={styles.subHeader}>Policies</Text>
      <FlatList
        data={policies}
        keyExtractor={(item) => item.PolicyID.toString()}
        renderItem={({ item }) => (
          <View style={styles.policyCard}>
            <Text>{item.PolicyNumber}</Text>
            <Text>Status: {item.Status}</Text>
          </View>
        )}
      />

      <TouchableOpacity
        style={styles.button}
        onPress={() => router.push({ pathname: "../SubmitClaim", params: { clientId: client.ClientID.toString() } })}
      >
        <Text style={styles.buttonText}>Submit Claim</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: colors.light },
  header: { fontSize: 22, fontWeight: "bold", marginBottom: 12, color: colors.primary },
  subHeader: { fontSize: 18, fontWeight: "bold", marginTop: 20, marginBottom: 12 },
  policyCard: { padding: 12, backgroundColor: colors.white, marginBottom: 12, borderRadius: 8 },
  button: { backgroundColor: colors.primary, padding: 16, borderRadius: 12, alignItems: "center", marginTop: 20 },
  buttonText: { color: colors.white, fontWeight: "bold" },
});
