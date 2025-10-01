import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import colors from "../constants/colors";

export default function ProductClaimsMI() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Text style={styles.text}>Product Claims MI (policy_type = 6) is Coming Soon!</Text>
      <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
        <Ionicons name="arrow-back-outline" size={20} color={colors.info} />
        <Text style={styles.backText}>Back to Policies</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center", backgroundColor: colors.light, padding: 20 },
  text: { fontSize: 18, fontWeight: "bold", color: colors.primary, textAlign: "center" },
  backButton: { flexDirection: "row", alignItems: "center", marginTop: 30 },
  backText: { fontSize: 16, color: colors.info, marginLeft: 6 },
});
