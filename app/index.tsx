// App/index.tsx
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import colors from "../constants/colors";

export default function Index() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Welcome to Insurance App</Text>

      {/* View All Clients Button */}
      <TouchableOpacity
        style={styles.button}
        onPress={() => router.push("/clients")}
      >
        <Ionicons name="people-outline" size={24} color={colors.white} />
        <Text style={styles.buttonText}>View All Clients</Text>
      </TouchableOpacity>

      {/* View Claims Button */}
      <TouchableOpacity
        style={[styles.button, { marginTop: 20 }]}
        onPress={() => router.push("/claims")}
      >
        <Ionicons name="document-text-outline" size={24} color={colors.white} />
        <Text style={styles.buttonText}>View Claims</Text>
      </TouchableOpacity>

      {/* Add Client Button (matches style of others) */}
      <TouchableOpacity
        style={[styles.button, { marginTop: 20 }]}
        onPress={() => router.push("/AddClient")} // ensure path matches your screen
      >
        <Ionicons name="person-add-outline" size={24} color={colors.white} />
        <Text style={styles.buttonText}>Add Client</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: colors.bgPrimary1,
    padding: 20,
  },
  header: {
    fontSize: 24,
    fontWeight: "bold",
    color: colors.primary,
    marginBottom: 40,
  },
  button: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.primary, 
    padding: 16,
    borderRadius: 12,
  },
  buttonText: {
    color: colors.white,
    fontSize: 18,
    marginLeft: 10,
  },
});
