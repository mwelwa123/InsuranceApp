import React, { useState } from "react";
import { ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View, Alert } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { useRouter } from "expo-router";
import colors from "../constants/colors";
import { addClient, Client } from "../services/api";
import GenderSelector from "../components/GenderSelector";

// ✅ Import React Native DateTimePicker
import DateTimePicker from "@react-native-community/datetimepicker";

export default function AddClient() {
  const router = useRouter();

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [dob, setDob] = useState<Date | null>(null); // ✅ Use Date object
  const [gender, setGender] = useState("");
  const [showDatePicker, setShowDatePicker] = useState(false);

  const handleAddClient = async () => {
    if (!firstName || !lastName || !email || !phone || !dob || !gender) {
      Alert.alert("Error", "Please fill in all fields");
      return;
    }

    const clientData: Client = {
      FirstName: firstName,
      LastName: lastName,
      Email: email,
      Phone: phone,
      DateOfBirth: dob.toISOString().split("T")[0], // convert to YYYY-MM-DD
      Gender: gender,
    };

    try {
      await addClient(clientData);
      Alert.alert("Success", "Client added successfully");
      router.push("/clients");
    } catch (error: any) {
      Alert.alert("Error", error.response?.data?.message || error.message);
    }
  };

  const handleDateChange = (event: any, selectedDate?: Date) => {
    setShowDatePicker(false);
    if (selectedDate) setDob(selectedDate);
  };

  return (
    <ScrollView style={styles.container}>
      {/* Back Button */}
      <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
        <Ionicons name="arrow-back-outline" size={24} color={colors.primary} />
        <Text style={styles.backText}>Back</Text>
      </TouchableOpacity>

      <Text style={styles.header}>Add New Client</Text>

      {/* First Name */}
      <View style={styles.inputContainer}>
        <Ionicons name="person-outline" size={20} color={colors.primary} style={styles.icon} />
        <TextInput
          style={styles.input}
          placeholder="First Name"
          value={firstName}
          onChangeText={setFirstName}
          placeholderTextColor="#A0AEC0"
        />
      </View>

      {/* Last Name */}
      <View style={styles.inputContainer}>
        <Ionicons name="person-outline" size={20} color={colors.primary} style={styles.icon} />
        <TextInput
          style={styles.input}
          placeholder="Last Name"
          value={lastName}
          onChangeText={setLastName}
          placeholderTextColor="#A0AEC0"
        />
      </View>

      {/* Email */}
      <View style={styles.inputContainer}>
        <Ionicons name="mail-outline" size={20} color={colors.primary} style={styles.icon} />
        <TextInput
          style={styles.input}
          placeholder="Email"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          placeholderTextColor="#A0AEC0"
        />
      </View>

      {/* Phone */}
      <View style={styles.inputContainer}>
        <Ionicons name="call-outline" size={20} color={colors.primary} style={styles.icon} />
        <TextInput
          style={styles.input}
          placeholder="Phone"
          value={phone}
          onChangeText={setPhone}
          keyboardType="phone-pad"
          placeholderTextColor="#A0AEC0"
        />
      </View>

      {/* Date of Birth Picker */}
      <TouchableOpacity style={styles.inputContainer} onPress={() => setShowDatePicker(true)}>
        <Ionicons name="calendar-outline" size={20} color={colors.primary} style={styles.icon} />
        <Text style={[styles.input, { color: dob ? colors.dark : "#A0AEC0" }]}>
          {dob ? dob.toDateString() : "Select Date of Birth"}
        </Text>
      </TouchableOpacity>

      {showDatePicker && (
        <DateTimePicker
          value={dob || new Date()}
          mode="date"
          display="default"
          maximumDate={new Date()}
          onChange={handleDateChange}
        />
      )}

      {/* Gender Selector */}
      <GenderSelector gender={gender} setGender={setGender} />

      {/* Add Client Button */}
      <TouchableOpacity style={styles.addButton} onPress={handleAddClient}>
        <Ionicons name="person-add-outline" size={20} color={colors.white} />
        <Text style={styles.addButtonText}>Add Client</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.light,
    padding: 20,
  },
  backButton: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 15,
  },
  backText: {
    color: colors.primary,
    fontSize: 16,
    marginLeft: 5,
  },
  header: {
    fontSize: 22,
    fontWeight: "bold",
    color: colors.primary,
    marginBottom: 20,
  },
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F7FAFC",
    borderWidth: 1,
    borderColor: "#CBD5E0",
    borderRadius: 10,
    paddingHorizontal: 10,
    paddingVertical: 12,
    marginBottom: 15,
  },
  icon: {
    marginRight: 10,
  },
  input: {
    flex: 1,
    fontSize: 16,
    color: colors.dark,
  },
  addButton: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: colors.success,
    paddingVertical: 14,
    borderRadius: 8,
    marginTop: 20,
  },
  addButtonText: {
    color: colors.white,
    fontSize: 16,
    fontWeight: "bold",
    marginLeft: 10,
  },
});
