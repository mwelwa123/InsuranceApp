import { useEffect, useState } from "react";
import { useRouter, useLocalSearchParams } from "expo-router";
import {
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  FlatList,
  ActivityIndicator,
  Alert,
} from "react-native";
import colors from "../constants/colors";
import { fetchPoliciesByClient, deletePolicyById } from "../services/api";

export default function PoliciesScreen() {
  const { clientId, clientName } = useLocalSearchParams<{
    clientId: string;
    clientName: string;
  }>();
  const router = useRouter();

  const [policies, setPolicies] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  // Fetch policies on mount or when clientId changes
  const loadPolicies = () => {
    if (!clientId) return;
    setLoading(true);
    fetchPoliciesByClient(Number(clientId))
      .then((res: any[]) => setPolicies(res))
      .catch((err: unknown) => console.error(err))
      .finally(() => setLoading(false));
  };

  useEffect(() => {
    loadPolicies();
  }, [clientId]);

  const handleDelete = (policyId: number) => {
    Alert.alert(
      "Confirm Delete",
      "Are you sure you want to delete this policy?",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Delete",
          style: "destructive",
          onPress: async () => {
            try {
              await deletePolicyById(policyId);
              Alert.alert("Success", "Policy deleted successfully");
              loadPolicies(); // Refresh the list
            } catch (err) {
              console.error(err);
              Alert.alert("Error", "Failed to delete policy");
            }
          },
        },
      ]
    );
  };

  if (loading)
    return <ActivityIndicator size="large" color={colors.primary} style={{ flex: 1 }} />;

  return (
    <View style={styles.container}>
      <Text style={styles.header}>{clientName}'s Policies</Text>

      {policies.length === 0 ? (
        <Text style={styles.noPoliciesText}>No policies found.</Text>
      ) : (
        <FlatList
          data={policies}
          keyExtractor={(item) => item.PolicyID.toString()}
          renderItem={({ item }) => (
            <View style={styles.card}>
              <TouchableOpacity
                style={styles.cardContent}
                onPress={() =>
                  item.PolicyType === 5
                    ? router.push(
                        `/product-claims-ul?clientId=${clientId}&policyId=${item.PolicyID}`
                      )
                    : router.push(
                        `/product-claims-mi?clientId=${clientId}&policyId=${item.PolicyID}`
                      )
                }
              >
                <Text style={styles.policyNumber}>{item.PolicyNumber}</Text>
                <Text style={styles.policyStatus}>Status: {item.Status}</Text>
                <Text style={styles.policyDates}>
                  {new Date(item.CommencementDate).toLocaleDateString()} -{" "}
                  {item.MaturityDate ? new Date(item.MaturityDate).toLocaleDateString() : "N/A"}
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.deleteButton}
                onPress={() => handleDelete(item.PolicyID)}
              >
                <Text style={styles.deleteText}>Delete</Text>
              </TouchableOpacity>
            </View>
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
  header: { fontSize: 22, fontWeight: "bold", color: colors.primary, marginBottom: 15 },
  noPoliciesText: { textAlign: "center", marginTop: 50, color: colors.dark, fontSize: 16 },
  card: {
    backgroundColor: colors.white,
    borderRadius: 10,
    padding: 15,
    marginBottom: 12,
    shadowColor: colors.dark,
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    elevation: 2,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  cardContent: { flex: 1 },
  policyNumber: { fontSize: 18, fontWeight: "bold", color: colors.primary },
  policyStatus: { fontSize: 14, color: colors.dark, marginTop: 3 },
  policyDates: { fontSize: 12, color: colors.dark, marginTop: 1 },
  deleteButton: {
    backgroundColor: "#ff4d4d",
    paddingVertical: 6,
    paddingHorizontal: 10,
    borderRadius: 6,
    marginLeft: 10,
  },
  deleteText: { color: colors.white, fontWeight: "bold" },
  backButton: { marginTop: 20, alignItems: "center" },
  backText: { fontSize: 16, color: colors.primary },
});
