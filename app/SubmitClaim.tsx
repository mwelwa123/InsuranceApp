// submitclaim.tsx
import { useRouter } from "expo-router";
import { useLocalSearchParams } from "expo-router/build/hooks";
import { useEffect, useState } from "react";
import { Alert, ScrollView, StyleSheet, Text, TouchableOpacity } from "react-native";
import colors from "../constants/colors";
import { createClaim, fetchPoliciesByClient, getMainClaimTypes } from "../services/api";



interface Policy {
  PolicyID: number;
  PolicyNumber: string;
}

interface ClaimType {
  ClaimTypeID: number;
  Name: string;
}

export default function SubmitClaim() {
  const router = useRouter();
  const { clientId } = useLocalSearchParams<{ clientId: string }>();

  const [policies, setPolicies] = useState<Policy[]>([]);
  const [claimTypes, setClaimTypes] = useState<ClaimType[]>([]);
  const [selectedPolicy, setSelectedPolicy] = useState<number | null>(null);
  const [selectedClaimType, setSelectedClaimType] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadData = async () => {
      try {
        if (!clientId) return;

        const policiesData = await fetchPoliciesByClient(Number(clientId));
        const claimTypesData = await getMainClaimTypes();

        setPolicies(policiesData);
        setClaimTypes(claimTypesData);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, [clientId]);

  const handleSubmit = async () => {
    if (!selectedPolicy || !selectedClaimType) {
      Alert.alert("Please select policy and claim type.");
      return;
    }

    try {
      await createClaim({
        ClientID: clientId,
        PolicyID: selectedPolicy,
        ClaimTypeID: selectedClaimType,
        Status: "Pending",
      });
      Alert.alert("Claim submitted successfully!");
     router.push("../claimsuccess");
    } catch (err) {
      console.error(err);
      Alert.alert("Failed to submit claim.");
    }
  };

  if (loading) return <Text>Loading...</Text>;

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.header}>Submit Claim</Text>

      <Text style={styles.label}>Select Policy:</Text>
      {policies.map((policy) => (
        <TouchableOpacity
          key={policy.PolicyID}
          style={[
            styles.option,
            selectedPolicy === policy.PolicyID && styles.selectedOption,
          ]}
          onPress={() => setSelectedPolicy(policy.PolicyID)}
        >
          <Text>{policy.PolicyNumber}</Text>
        </TouchableOpacity>
      ))}

      <Text style={styles.label}>Select Claim Type:</Text>
      {claimTypes.map((type) => (
        <TouchableOpacity
          key={type.ClaimTypeID}
          style={[
            styles.option,
            selectedClaimType === type.ClaimTypeID && styles.selectedOption,
          ]}
          onPress={() => setSelectedClaimType(type.ClaimTypeID)}
        >
          <Text>{type.Name}</Text>
        </TouchableOpacity>
      ))}

      {/* Add file upload inputs if needed here */}

      <TouchableOpacity style={styles.button} onPress={handleSubmit}>
        <Text style={styles.buttonText}>Submit Claim</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
    backgroundColor: colors.light,
  },
  header: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 20,
  },
  label: {
    fontWeight: "bold",
    marginTop: 16,
    marginBottom: 8,
  },
  option: {
    padding: 12,
    backgroundColor: colors.white,
    marginBottom: 8,
    borderRadius: 8,
  },
  selectedOption: {
    borderWidth: 2,
    borderColor: colors.primary,
  },
  button: {
    backgroundColor: colors.primary,
    padding: 16,
    borderRadius: 12,
    marginTop: 24,
    alignItems: "center",
  },
  buttonText: {
    color: colors.white,
    fontWeight: "bold",
  },
});

