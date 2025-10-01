// AddClient.tsx
import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import React, { useState } from "react";
import {
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import colors from "../constants/colors"; // Adjust path if needed

const BASE_URL = "http://10.200.10.185:5000/api"; // Backend IP

export default function AddClientScreen() {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [dob, setDob] = useState("");

  const navigation = useNavigation();

  const handleSubmit = async () => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phoneRegex = /^\+?\d{10,15}$/;

    if (!firstName || !lastName || !email || !phone || !dob) {
      Alert.alert("Error", "Please fill in all fields");
      return;
    }

    if (!emailRegex.test(email)) {
      Alert.alert("Error", "Please enter a valid email address");
      return;
    }

    if (!phoneRegex.test(phone)) {
      Alert.alert(
        "Error",
        "Please enter a valid phone number (10-15 digits, optional +)"
      );
      return;
    }

    try {
      const response = await fetch(`${BASE_URL}/clients`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          FirstName: firstName,
          LastName: lastName,
          Email: email,
          Phone: phone,
          DateOfBirth: dob,
        }),
      });

      if (!response.ok) throw new Error("Failed to add client");

      Alert.alert("Success", "Client added successfully!");
      navigation.goBack();
    } catch (err) {
      console.error(err);
      Alert.alert("Error", "Could not add client. Check your backend.");
    }
  };

  const fields = [
    { label: "First Name", value: firstName, setter: setFirstName },
    { label: "Last Name", value: lastName, setter: setLastName },
    { label: "Email", value: email, setter: setEmail, keyboard: "email-address" },
    { label: "Phone", value: phone, setter: setPhone, keyboard: "phone-pad" },
    { label: "Date of Birth (YYYY-MM-DD)", value: dob, setter: setDob },
  ];

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.contentContainer}
      showsVerticalScrollIndicator={false}
    >
      <Text style={styles.header}>Add New Client</Text>

      {fields.map((field, index) => (
        <View key={index} style={{ marginBottom: 16 }}>
          <Text style={styles.label}>{field.label}</Text>
          <TextInput
            style={styles.input}
            value={field.value}
            onChangeText={field.setter}
            placeholder={field.label}
            keyboardType={field.keyboard ?? "default"} // ✅ Fixes TS error
            autoCapitalize="none"
          />
        </View>
      ))}

      <TouchableOpacity style={styles.button} onPress={handleSubmit}>
        <Text style={styles.buttonText}>Add Client</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.button, { marginTop: 12, backgroundColor: colors.secondary }]}
        onPress={() => navigation.goBack()}
      >
        <Ionicons name="arrow-back-outline" size={20} color={colors.white} />
        <Text style={styles.buttonText}>Back</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.bgPrimary1,
  },
  contentContainer: {
    padding: 20,
    paddingBottom: 40,
  },
  header: {
    fontSize: 24,
    fontWeight: "bold",
    color: colors.primary,
    marginBottom: 30,
    textAlign: "center",
  },
  label: {
    fontWeight: "600",
    marginBottom: 6,
    color: "#555",
  },
  input: {
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 12,
    padding: 12,
    backgroundColor: "#fff",
    fontSize: 16,
  },
  button: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: colors.primary,
    padding: 16,
    borderRadius: 12,
  },
  buttonText: {
    color: colors.white,
    fontSize: 18,
    fontWeight: "600",
    marginLeft: 8,
  },
});
