import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { ScrollView, StyleSheet, Text, TouchableOpacity } from "react-native";
import colors from "../constants/colors";

export default function Index() {
  const router = useRouter();

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.header}>Welcome to Insurance App</Text>
      <Text style={styles.subtitle}>Manage your clients and claims with ease</Text>

      <Text style={styles.sectionHeader}>Quick Actions</Text>

      {/* View All Clients Button */}
      <TouchableOpacity
        style={styles.primaryButton}
        onPress={() => router.push("/clients")}
      >
        <Ionicons name="people-outline" size={20} color={colors.white} />
        <Text style={styles.buttonText}>View All Clients</Text>
      </TouchableOpacity>

      {/* Add Client Button */}
      <TouchableOpacity
        style={styles.secondaryButton}
        onPress={() => router.push("/AddClient")}
      >
        <Ionicons name="person-add-outline" size={20} color={colors.primary} />
        <Text style={styles.secondaryButtonText}>Add Client</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 20,
    backgroundColor: colors.light,
    padding: 30,
  },
  header: {
    fontSize: 22,
    fontWeight: "bold",
    color: colors.primary,
    marginBottom: 5,
    textAlign: "center",
  },
  subtitle: {
    fontSize: 16,
    color: colors.dark,
    marginBottom: 20,
    textAlign: "center",
  },
  sectionHeader: {
    fontSize: 18,
    fontWeight: "bold",
    color: colors.primary,
    marginTop: 10,
    marginBottom: 10,
  },
  primaryButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.success,
    padding: 14,
    borderRadius: 8,
    marginTop: 15,
    shadowColor: colors.dark,
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    elevation: 2,
  },
  secondaryButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#e0e0e0",
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 25,
    marginTop: 15,
    shadowColor: colors.dark,
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    elevation: 2,
  },
  buttonText: {
    color: colors.white,
    fontSize: 16,
    fontWeight: "bold",
    marginLeft: 10,
  },
  secondaryButtonText: {
    color: colors.primary,
    fontSize: 16,
    fontWeight: "500",
    marginLeft: 10,
  },
});