import { Ionicons } from "@expo/vector-icons";
import * as ImagePicker from "expo-image-picker";
import { useState } from "react";
import {
  Alert,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import colors from "../constants/colors";
import { createClaim } from "../services/api";
import { useNavigation } from "@react-navigation/native"; // ✅ Import navigation

export default function ProductClaimsUL() {
  const navigation = useNavigation(); // ✅ Initialize navigation

  const [nrcFront, setNrcFront] = useState<any>(null);
  const [nrcBack, setNrcBack] = useState<any>(null);
  const [liveImage, setLiveImage] = useState<any>(null);
  const [bankForm, setBankForm] = useState<any>(null);

  // Temporary test values – replace these with dynamic IDs later
  const PolicyID = 1;
  const ClaimTypeID = 2;

  const takeLiveImage = async () => {
    const permission = await ImagePicker.requestCameraPermissionsAsync();
    if (!permission.granted) {
      Alert.alert("Permission Required", "Camera access is needed to take a photo.");
      return;
    }

    const result = await ImagePicker.launchCameraAsync({
      allowsEditing: true,
      quality: 1,
    });

    if (!result.canceled) setLiveImage(result.assets[0]);
  };

  const pickFile = async (setter: any) => {
    const result = await ImagePicker.launchImageLibraryAsync({
      allowsEditing: true,
      quality: 1,
    });

    if (!result.canceled) setter(result.assets[0]);
  };

  const handleSubmit = async () => {
    if (!nrcFront || !nrcBack || !liveImage || !bankForm) {
      Alert.alert("Validation", "Please upload all required documents.");
      return;
    }

    const formData = new FormData();
    formData.append("PolicyID", PolicyID.toString());
    formData.append("ClaimTypeID", ClaimTypeID.toString());

    const appendFile = async (file: any, name: string) => {
      const blob = await (await fetch(file.uri)).blob();
      formData.append(name, blob, file.uri.split("/").pop());
    };

    await appendFile(nrcFront, "nrcFront");
    await appendFile(nrcBack, "nrcBack");
    await appendFile(liveImage, "liveImage");
    await appendFile(bankForm, "bankForm");

    try {
      await createClaim(formData);
      Alert.alert("Success", "Claim submitted successfully!");
      setNrcFront(null);
      setNrcBack(null);
      setLiveImage(null);
      setBankForm(null);
    } catch (err) {
      console.error("Error creating claim:", err);
      Alert.alert("Error", "Failed to submit claim. Try again.");
    }
  };

  const FilePreview = ({ file }: { file: any }) => (
    <Image source={{ uri: file.uri }} style={styles.thumbnail} />
  );

  const UploadCard = ({
    label,
    icon,
    onPress,
    file,
  }: {
    label: string;
    icon: keyof typeof Ionicons.glyphMap;
    onPress: () => void;
    file: any;
  }) => (
    <View style={styles.card}>
      <TouchableOpacity style={styles.uploadArea} onPress={onPress}>
        <Ionicons name={icon} size={24} color={colors.primary} />
        <Text style={styles.uploadLabel}>{label}</Text>
      </TouchableOpacity>
      {file && (
        <View style={styles.previewContainer}>
          <FilePreview file={file} />
        </View>
      )}
    </View>
  );

  return (
    <ScrollView style={styles.container}>
      {/* ✅ Back button */}
      <TouchableOpacity
        style={styles.backButton}
        onPress={() => navigation.goBack()}
      >
        <Ionicons name="arrow-back" size={24} color={colors.primary} />
        <Text style={styles.backText}>Back</Text>
      </TouchableOpacity>

      <Text style={styles.header}>Claim Requirements</Text>
      <Text style={styles.subHeader}>
        Upload the following documents to proceed with your claim
      </Text>

      <UploadCard
        label="Upload NRC Front"
        icon="id-card-outline"
        onPress={() => pickFile(setNrcFront)}
        file={nrcFront}
      />
      <UploadCard
        label="Upload NRC Back"
        icon="id-card-outline"
        onPress={() => pickFile(setNrcBack)}
        file={nrcBack}
      />
      <UploadCard
        label="Take Live Image"
        icon="camera-outline"
        onPress={takeLiveImage}
        file={liveImage}
      />
      <UploadCard
        label="Upload Bank Form / Statement"
        icon="document-text-outline"
        onPress={() => pickFile(setBankForm)}
        file={bankForm}
      />

      <TouchableOpacity style={styles.submitButton} onPress={handleSubmit}>
        <Ionicons name="cloud-upload-outline" size={20} color={colors.white} />
        <Text style={styles.submitText}>Submit Claim</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f7fa",
    padding: 16,
  },
  backButton: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
  },
  backText: {
    color: colors.primary,
    fontSize: 16,
    fontWeight: "500",
    marginLeft: 6,
  },
  header: {
    fontSize: 22,
    fontWeight: "bold",
    color: colors.primary,
    marginBottom: 4,
    textAlign: "center",
  },
  subHeader: {
    fontSize: 14,
    color: "#555",
    textAlign: "center",
    marginBottom: 16,
  },
  card: {
    backgroundColor: colors.white,
    borderRadius: 16,
    padding: 16,
    marginBottom: 16,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowOffset: { width: 0, height: 3 },
    shadowRadius: 5,
    elevation: 2,
  },
  uploadArea: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 6,
  },
  uploadLabel: {
    fontSize: 16,
    color: colors.dark,
    marginLeft: 10,
    fontWeight: "500",
  },
  previewContainer: {
    marginTop: 10,
    alignItems: "center",
  },
  thumbnail: {
    width: 140,
    height: 100,
    borderRadius: 12,
    resizeMode: "cover",
  },
  submitButton: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: colors.success,
    paddingVertical: 14,
    borderRadius: 12,
    marginTop: 10,
  },
  submitText: {
    color: colors.white,
    fontSize: 16,
    fontWeight: "bold",
    marginLeft: 8,
  },
});
