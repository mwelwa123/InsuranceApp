import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import colors from "../constants/colors";

interface GenderSelectorProps {
  gender: string;
  setGender: (value: string) => void;
}

export default function GenderSelector({ gender, setGender }: GenderSelectorProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>Gender</Text>
      <View style={styles.optionsContainer}>
        <TouchableOpacity
          style={[
            styles.option,
            gender === "Male" ? styles.selectedOption : null,
          ]}
          onPress={() => setGender("Male")}
        >
          <Text
            style={[
              styles.optionText,
              gender === "Male" ? styles.selectedText : null,
            ]}
          >
            Male
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.option,
            gender === "Female" ? styles.selectedOption : null,
          ]}
          onPress={() => setGender("Female")}
        >
          <Text
            style={[
              styles.optionText,
              gender === "Female" ? styles.selectedText : null,
            ]}
          >
            Female
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 15,
  },
  label: {
    fontSize: 16,
    fontWeight: "500",
    color: colors.primary,
    marginBottom: 8,
  },
  optionsContainer: {
    flexDirection: "row",
  },
  option: {
    flex: 1,
    paddingVertical: 10,
    marginRight: 10,
    borderWidth: 1,
    borderColor: colors.primary,
    borderRadius: 8,
    alignItems: "center",
    backgroundColor: "#F7FAFC",
  },
  selectedOption: {
    backgroundColor: colors.primary,
  },
  optionText: {
    color: colors.primary,
    fontSize: 16,
  },
  selectedText: {
    color: "#FFFFFF",
    fontWeight: "bold",
  },
});
