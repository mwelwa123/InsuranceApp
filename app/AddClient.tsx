import { Ionicons } from "@expo/vector-icons";
import { useNavigation } from "@react-navigation/native";
import { LinearGradient } from "expo-linear-gradient"; // ✅ gradient buttons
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
import colors from "../constants/colors";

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
      Alert.alert("Missing Info", "Please fill in all fields before submitting.");
      return;
    }

    if (!emailRegex.test(email)) {
      Alert.alert("Invalid Email", "Please enter a valid email address.");
      return;
    }

    if (!phoneRegex.test(phone)) {
      Alert.alert(
        "Invalid Phone",
        "Phone must be 10–15 digits. You may start with +."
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
    { label: "First Name", value: firstName, setter: setFirstName, icon: "person" },
    { label: "Last Name", value: lastName, setter: setLastName, icon: "person-outline" },
    { label: "Email", value: email, setter: setEmail, keyboard: "email-address", icon: "mail" },
    { label: "Phone", value: phone, setter: setPhone, keyboard: "phone-pad", icon: "call" },
    { label: "Date of Birth (YYYY-MM-DD)", value: dob, setter: setDob, icon: "calendar" },
  ];

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.contentContainer}
      showsVerticalScrollIndicator={false}
    >
      <Text style={styles.header}>➕ Add New Client</Text>

      {fields.map((field, index) => (
        <View key={index} style={styles.inputContainer}>
          <Ionicons name={field.icon as any} size={20} color={colors.primary} style={styles.inputIcon} />
          <TextInput
            style={styles.input}
            value={field.value}
            onChangeText={field.setter}
            placeholder={field.label}
            keyboardType={field.keyboard ?? "default"}
            autoCapitalize="none"
          />
        </View>
      ))}

      {/* Submit Button with Gradient */}
      <TouchableOpacity onPress={handleSubmit} activeOpacity={0.9}>
        <LinearGradient
          colors={[colors.primary, "#0056b3"]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.button}
        >
          <Ionicons name="checkmark-circle-outline" size={22} color={colors.white} />
          <Text style={styles.buttonText}>Add Client</Text>
        </LinearGradient>
      </TouchableOpacity>

      {/* Back Button */}
      <TouchableOpacity
        style={[styles.button, { backgroundColor: colors.secondary, marginTop: 12 }]}
        onPress={() => navigation.goBack()}
      >
        <Ionicons name="arrow-back-outline" size={22} color={colors.white} />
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
    paddingBottom: 50,
  },
  header: {
    fontSize: 24,
    fontWeight: "bold",
    color: colors.primary,
    marginBottom: 30,
    textAlign: "center",
  },
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 12,
    paddingHorizontal: 10,
    paddingVertical: 12,
    backgroundColor: "#fff",
    marginBottom: 16,
  },
  inputIcon: {
    marginRight: 8,
  },
  input: {
    flex: 1,
    fontSize: 16,
    color: "#333",
  },
  button: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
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
