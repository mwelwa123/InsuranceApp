import { Ionicons } from "@expo/vector-icons";
import { Picker } from "@react-native-picker/picker"; // ✅ Gender picker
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
import colors from "../constants/colors";

const BASE_URL = "http://10.200.10.185:5000/api"; // Backend IP

export default function AddClientScreen() {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [dob, setDob] = useState("");
  const [gender, setGender] = useState(""); // ✅ Picker state

  const navigation = useNavigation();

  const handleSubmit = async () => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phoneRegex = /^\+?\d{10,15}$/;

    if (!firstName || !lastName || !email || !phone || !dob || !gender) {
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
          Gender: gender,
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
    {
      label: "Email",
      value: email,
      setter: setEmail,
      keyboard: "email-address",
      icon: "mail",
    },
    { label: "Phone", value: phone, setter: setPhone, keyboard: "phone-pad", icon: "call" },
    { label: "Date of Birth (YYYY-MM-DD)", value: dob, setter: setDob, icon: "calendar" },
  ];

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.header}>Add New Client</Text>

      <Text style={styles.sectionHeader}>Client Details</Text>

      {fields.map((field, index) => (
        <View key={index} style={styles.inputContainer}>
          <Ionicons name={field.icon} size={20} color={colors.primary} style={styles.inputIcon} />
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

      {/* Gender Picker */}
      <View style={[styles.inputContainer, { paddingHorizontal: 10 }]}>
        <Ionicons name="person" size={20} color={colors.primary} style={styles.inputIcon} />
        <Picker
          selectedValue={gender}
          onValueChange={setGender}
          style={{ flex: 1, color: colors.dark }}
        >
          <Picker.Item label="Select Gender" value="" />
          <Picker.Item label="Male" value="Male" />
          <Picker.Item label="Female" value="Female" />
        </Picker>
      </View>

      <TouchableOpacity style={styles.submitButton} onPress={handleSubmit}>
        <Text style={styles.submitText}>Add Client</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
        <Text style={styles.backText}>Back</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.light,
    padding: 25,
  },
  header: {
    fontSize: 22,
    fontWeight: "bold",
    color: colors.primary,
    marginBottom: 5,
  },
  sectionHeader: {
    fontSize: 18,
    fontWeight: "bold",
    marginTop: 10,
    marginBottom: 5,
  },
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.white,
    padding: 12,
    borderRadius: 10,
    marginBottom: 15,
    shadowColor: colors.dark,
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    elevation: 2,
  },
  inputIcon: {
    marginRight: 10,
  },
  input: {
    flex: 1,
    fontSize: 16,
    color: colors.dark,
  },
  submitButton: {
    backgroundColor: colors.success,
    padding: 14,
    borderRadius: 8,
    marginTop: 15,
    alignItems: "center",
  },
  submitText: {
    color: colors.white,
    fontWeight: "bold",
    fontSize: 16,
  },
  backButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#e0e0e0",
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 25,
    marginTop: 15,
  },
  backText: {
    fontSize: 16,
    color: colors.primary,
    marginLeft: 6,
    fontWeight: "500",
  },
});
