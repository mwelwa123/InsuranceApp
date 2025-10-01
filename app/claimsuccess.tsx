// app/claimsuccess.tsx
import { useRouter } from "expo-router";
import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import colors from "../constants/colors";

export default function ClaimSuccess() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Claim Submitted Successfully!</Text>
      <Text style={styles.message}>
        Your claim has been submitted and is now pending review.
      </Text>

      <TouchableOpacity
        style={styles.button}
        onPress={() => router.push("/clients")}
      >
        <Text style={styles.buttonText}>Back to Clients</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
    backgroundColor: colors.bgPrimary1,
  },
  header: {
    fontSize: 24,
    fontWeight: "bold",
    color: colors.primary,
    marginBottom: 20,
    textAlign: "center",
  },
  message: {
    fontSize: 16,
    color: colors.dark,
    marginBottom: 40,
    textAlign: "center",
  },
  button: {
    backgroundColor: colors.primary,
    padding: 16,
    borderRadius: 12,
  },
  buttonText: {
    color: colors.white,
    fontSize: 18,
  },
});
