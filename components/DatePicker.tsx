import React, { useState } from "react";
import { View, Text, TouchableOpacity, StyleSheet, Platform } from "react-native";
import DateTimePicker from "@react-native-community/datetimepicker";
import { Ionicons } from "@expo/vector-icons";
import colors from "../constants/colors";

interface Props {
  date: Date;
  setDate: (date: Date) => void;
}

export default function DatePicker({ date, setDate }: Props) {
  const [show, setShow] = useState(false);

  const onChange = (event: any, selectedDate?: Date) => {
    setShow(Platform.OS === "ios"); // keep open on iOS
    if (selectedDate) setDate(selectedDate);
  };

  return (
    <View style={styles.container}>
      <Ionicons name="calendar-outline" size={20} color={colors.primary} style={styles.icon} />
      <TouchableOpacity style={styles.button} onPress={() => setShow(true)}>
        <Text style={styles.text}>{date.toISOString().split("T")[0]}</Text>
      </TouchableOpacity>
      {show && (
        <DateTimePicker
          value={date}
          mode="date"
          display="default"
          onChange={onChange}
          maximumDate={new Date()}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#F7FAFC",
    borderWidth: 1,
    borderColor: "#CBD5E0",
    borderRadius: 10,
    paddingHorizontal: 10,
    paddingVertical: 8,
    marginBottom: 15,
  },
  icon: {
    marginRight: 10,
  },
  button: {
    flex: 1,
  },
  text: {
    fontSize: 16,
    color: colors.dark,
  },
});
