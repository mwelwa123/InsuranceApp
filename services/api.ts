import axios from "axios";
import { Platform } from "react-native";

// ------------------- BASE URL -------------------
let baseURL = "";

// For Android emulator
if (Platform.OS === "android") {
  baseURL = "http://10.0.2.2:5000/api";
} 
// For iOS simulator
else if (Platform.OS === "ios") {
  baseURL = "http://localhost:5000/api";
} 
// For physical devices (LAN IP)
else {
  // Replace with your PC's LAN IPv4
 baseURL = "http://10.200.10.185:5000/api"; // Physical device
}

// Axios instance
const API = axios.create({
  baseURL,
  timeout: 10000,
});

// ------------------- API FUNCTIONS -------------------
export const fetchClients = async () => {
  const res = await API.get("/clients");
  return res.data;
};

export const fetchPolicies = async (clientId: number) => {
  const res = await API.get(`/policies/${clientId}`);
  return res.data;
};

export const fetchClaims = async (policyId: number) => {
  const res = await API.get(`/claims/${policyId}`);
  return res.data;
};

export const fetchClaimTypes = async () => {
  const res = await API.get("/claimTypes");
  return res.data;
};

export default API;
