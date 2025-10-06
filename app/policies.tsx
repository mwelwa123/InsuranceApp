import { useEffect, useState } from "react";
import { useRouter, useLocalSearchParams } from "expo-router";
import { StyleSheet, Text, TouchableOpacity, View, FlatList, ActivityIndicator } from "react-native";
import colors from "../constants/colors";
import { fetchPoliciesByClient } from "../services/api";

export default function PoliciesScreen() {
  const { clientId, clientName } = useLocalSearchParams<{ clientId: string; clientName: string }>();
  const router = useRouter();
  const [policies, setPolicies] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!clientId) return;
    fetchPoliciesByClient(Number(clientId))
      .then((res: any[]) => setPolicies(res))
      .catch((err: unknown) => console.error(err))
      .finally(() => setLoading(false));
  }, [clientId]);

  if (loading) return <ActivityIndicator size="large" color={colors.primary} style={{ flex: 1 }} />;

  return (
    <View style={styles.container}>
      <Text style={styles.header}>{clientName}'s Policies</Text>
      <FlatList
        data={policies}
        keyExtractor={(item) => item.PolicyID.toString()}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.card}
            onPress={() =>
              item.PolicyType === 5
                ? router.push(`/product-claims-ul?clientId=${clientId}&policyId=${item.PolicyID}`)
                : router.push(`/product-claims-mi?clientId=${clientId}&policyId=${item.PolicyID}`)
            }
          >
            <Text style={styles.cardText}>{item.PolicyNumber} ({item.Status})</Text>
          </TouchableOpacity>
        )}
      />
      <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
        <Text style={styles.backText}>Back to Clients</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.light, padding: 20 },
  header: { fontSize: 22, fontWeight: "bold", color: colors.primary, marginBottom: 15 },
  card: { backgroundColor: colors.white, padding: 15, borderRadius: 10, marginBottom: 10, shadowColor: colors.dark, shadowOpacity: 0.05, shadowOffset: { width: 0, height: 2 }, shadowRadius: 4, elevation: 2 },
  cardText: { fontSize: 18, color: colors.dark },
  backButton: { marginTop: 20, alignItems: "center" },
  backText: { fontSize: 16, color: colors.primary }
});
