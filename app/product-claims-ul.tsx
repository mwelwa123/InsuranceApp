import { Ionicons } from "@expo/vector-icons";
import { Picker } from "@react-native-picker/picker";
import * as DocumentPicker from "expo-document-picker";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { Alert, ScrollView, StyleSheet, Text, TouchableOpacity } from "react-native";
import colors from "../constants/colors";
import { createClaim, getMainClaimTypes, getSubClaimTypes } from "../services/api";

export default function ProductClaimsUL() {
  const router = useRouter();
  const { clientId, policyId } = useLocalSearchParams<{ clientId: string; policyId: string }>();
  const [mainClaimTypes, setMainClaimTypes] = useState<any[]>([]);
  const [subClaimTypes, setSubClaimTypes] = useState<any[]>([]);
  const [selectedMain, setSelectedMain] = useState<number | null>(null);
  const [selectedSub, setSelectedSub] = useState<number | null>(null);
  const [nrcFile, setNrcFile] = useState<any>(null);
  const [passportFile, setPassportFile] = useState<any>(null);
  const [bankFormFile, setBankFormFile] = useState<any>(null);
  const [proofOfDeathFile, setProofOfDeathFile] = useState<any>(null);

  useEffect(() => {
    getMainClaimTypes().then((res: any[]) => setMainClaimTypes(res));
  }, []);

  useEffect(() => {
    if (!selectedMain) return;
    getSubClaimTypes(selectedMain).then((res: any[]) => setSubClaimTypes(res));
  }, [selectedMain]);

  const pickFile = async (setter: any) => {
    const result = await DocumentPicker.getDocumentAsync({});
    if (!result.canceled) setter(result.assets[0]); // Use assets[0] to get the first selected file
  };

  const handleSubmit = async () => {
    if (!selectedMain || !selectedSub) {
      Alert.alert("Validation", "Select claim types");
      return;
    }
    if (!nrcFile || !passportFile || !bankFormFile) {
      Alert.alert("Validation", "Upload required files");
      return;
    }

    const formData = new FormData();
    formData.append("policyId", policyId);
    formData.append("claimTypeId", String(selectedSub));
    const nrcBlob = await (await fetch(nrcFile.uri)).blob();
    formData.append("nrcFile", nrcBlob, nrcFile.name);

    const passportBlob = await (await fetch(passportFile.uri)).blob();
    formData.append("passportFile", passportBlob, passportFile.name);

    const bankFormBlob = await (await fetch(bankFormFile.uri)).blob();
    formData.append("bankFormFile", bankFormBlob, bankFormFile.name);

    if (proofOfDeathFile) {
      const proofOfDeathBlob = await (await fetch(proofOfDeathFile.uri)).blob();
      formData.append("proofOfDeathFile", proofOfDeathBlob, proofOfDeathFile.name);
    }

    await createClaim(formData);
    Alert.alert("Success", "Claim submitted!");
    router.back();
  };

  // Helper function to truncate file name if too long
  const getFileNameDisplay = (file: any, defaultText: string) => {
    if (!file || !file.name) return defaultText;
    const maxLength = 20; // Limit to 20 characters for display
    return file.name.length > maxLength ? `${file.name.substring(0, maxLength)}...` : file.name;
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.header}>Product Claims UL</Text>
      <Text style={styles.sectionHeader}>Select Claim Type Group</Text>
      <Picker
        selectedValue={selectedMain}
        onValueChange={(val) => {
          setSelectedMain(Number(val));
          setSelectedSub(null);
        }}
        style={styles.picker}
      >
        <Picker.Item label="Select Claim Type Group" value={null} />
        {mainClaimTypes.map((ct) => (
          <Picker.Item key={ct.ClaimTypeID} label={ct.Name} value={ct.ClaimTypeID} />
        ))}
      </Picker>

      <Text style={styles.sectionHeader}>Select Claim Type</Text>
      <Picker
        selectedValue={selectedSub}
        enabled={!!selectedMain}
        onValueChange={(val) => setSelectedSub(Number(val))}
        style={styles.picker}
      >
        <Picker.Item label="Select Claim Type" value={null} />
        {selectedMain &&
          subClaimTypes.map((ct) => (
            <Picker.Item key={ct.ClaimTypeID} label={ct.Name} value={ct.ClaimTypeID} />
          ))}
      </Picker>

      <Text style={styles.sectionHeader}>Requirements</Text>
      <TouchableOpacity style={styles.uploadButton} onPress={() => pickFile(setNrcFile)}>
        <Ionicons name="document-outline" size={20} color={colors.primary} />
        <Text style={styles.uploadText}>{getFileNameDisplay(nrcFile, "Upload NRC")}</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.uploadButton} onPress={() => pickFile(setPassportFile)}>
        <Ionicons name="camera-outline" size={20} color={colors.primary} />
        <Text style={styles.uploadText}>{getFileNameDisplay(passportFile, "Upload Passport")}</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.uploadButton} onPress={() => pickFile(setBankFormFile)}>
        <Ionicons name="file-tray-full-outline" size={20} color={colors.primary} />
        <Text style={styles.uploadText}>{getFileNameDisplay(bankFormFile, "Upload Bank Form")}</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.uploadButton} onPress={() => pickFile(setProofOfDeathFile)}>
        <Ionicons name="heart-outline" size={20} color={colors.primary} />
        <Text style={styles.uploadText}>
          {getFileNameDisplay(proofOfDeathFile, "Upload Proof of Death (Optional)")}
        </Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.submitButton} onPress={handleSubmit}>
        <Text style={styles.submitText}>Submit Claim</Text>
      </TouchableOpacity>

      <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
        <Text style={styles.backText}>Back to Policies</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.light, padding: 20 },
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
    marginBottom: 2,
  },
  picker: {
    marginBottom: 2,
  },
  uploadButton: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.white,
    padding: 12,
    borderRadius: 10,
    marginBottom: 10,
    shadowColor: colors.dark,
    shadowOpacity: 0.05,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    elevation: 2,
  },
  uploadText: {
    fontSize: 16,
    color: colors.dark,
    marginLeft: 10,
    flex: 1, // Allow text to take available space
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