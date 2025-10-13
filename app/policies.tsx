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
  const [error, setError] = useState("");

  useEffect(() => {
    if (!clientId) return;

    const fetchData = async () => {
      try {
        console.log("Fetching policies for clientId:", clientId);
        const data = await fetchPoliciesByClient(Number(clientId));
        console.log("Policies fetched:", data);
        setPolicies(data);
      } catch (err) {
        console.error(err);
        setError("Failed to fetch policies. Please try again.");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [clientId]);

  if (loading) {
    return (
      <View style={styles.loaderContainer}>
        <ActivityIndicator size="large" color={colors.primary} />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.header}>{clientName}'s Policies</Text>

      {error ? (
        <Text style={styles.errorText}>{error}</Text>
      ) : policies.length === 0 ? (
        <Text style={styles.noDataText}>No policies found.</Text>
      ) : (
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
              <Text style={styles.cardText}>
                {item.PolicyNumber} ({item.Status})
              </Text>
              <Text style={styles.subText}>
                {item.CommencementDate ? new Date(item.CommencementDate).toLocaleDateString() : ""} -{" "}
                {item.MaturityDate ? new Date(item.MaturityDate).toLocaleDateString() : "N/A"}
              </Text>
            </TouchableOpacity>
          )}
        />
      )}

      <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
        <Text style={styles.backText}>Back to Clients</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.light, padding: 20 },
  loaderContainer: { flex: 1, justifyContent: "center", alignItems: "center" },
  header: { fontSize: 22, fontWeight: "bold", color: colors.primary, marginBottom: 15 },
  card: {
    backgroundColor: colors.white,
    padding: 15,
    borderRadius: 10,
    marginBottom: 10,
    shadowColor: colors.dark,
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    elevation: 2,
  },
  cardText: { fontSize: 18, color: colors.dark, fontWeight: "500" },
  subText: { fontSize: 14, color: colors.dark, marginTop: 4 },
  backButton: { marginTop: 20, alignItems: "center" },
  backText: { fontSize: 16, color: colors.primary },
  noDataText: { textAlign: "center", fontSize: 16, color: colors.dark, marginTop: 20 },
  errorText: { textAlign: "center", fontSize: 16, color: "red", marginTop: 20 },
});
