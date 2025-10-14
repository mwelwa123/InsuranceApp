import axios from "axios";
import { Platform } from "react-native";

// ✅ Update this to your computer's IPv4 address
const LOCAL_IP = "10.200.10.185";
const PORT = 5000;

let baseURL = "";

if (Platform.OS === "android") {
  // Android emulator uses special alias to localhost
  baseURL = `http://10.0.2.2:${PORT}/api`;
} else {
  // iOS simulator or physical devices
  baseURL = `http://${LOCAL_IP}:${PORT}/api`;
}

// ✅ Create a single Axios instance
const API = axios.create({
  baseURL,
  timeout: 10000, // increased timeout to 10s
});

// ✅ API Endpoints
export const fetchClients = async () => {
  const res = await API.get("/clients");
  return res.data;
};

// Fetch claims for all clients
export const fetchClaims = async () => {
  const res = await API.get("/claims");
  return res.data;
};

// Fetch all policies
export const fetchAllPolicies = async () => {
  const res = await API.get("/policies");
  return res.data;
};

// Fetch policies for a specific client
export const fetchPoliciesByClient = async (clientId: number) => {
  const res = await API.get(`/policies/client/${clientId}`);
  return res.data;
};

// ✅ Fetch claims for a specific client
export const fetchClientClaims = async (clientId: number) => {
  const res = await API.get(`/claims/client/${clientId}`);
  return res.data;
};

// Fetch client details
export const fetchClientDetails = async (clientId: number) => {
  const res = await API.get(`/clients/${clientId}`);
  return res.data;
};

// Fetch claims by policy
export const fetchClaimsByPolicy = async (policyId: number) => {
  const res = await API.get(`/claims/${policyId}`);
  return res.data;
};

// Fetch claim types
export const fetchClaimTypes = async () => {
  const res = await API.get("/claimTypes");
  return res.data;
};

// Fetch main claim types
export const getMainClaimTypes = async () => {
  const res = await API.get("/claimTypes/main");
  return res.data;
};

// Fetch sub claim types for a main claim type
export const getSubClaimTypes = async (mainClaimTypeId: number) => {
  const res = await API.get(`/claimTypes/sub/${mainClaimTypeId}`);
  return res.data;
};

// Add a new client
export const addClient = async (clientData: any) => {
  try {
    const res = await API.post("/clients", clientData);
    return res.data;
  } catch (error: any) {
    console.error("Error adding client:", error.response?.data || error.message);
    throw error;
  }
};

// Create a claim
export const createClaim = async (claimData: any) => {
  const res = await API.post("/claims", claimData);
  return res.data;
};

// Delete a policy by ID
export const deletePolicyById = async (policyId: number) => {
  try {
    const res = await API.delete(`/policies/${policyId}`);
    return res.data;
  } catch (error: any) {
    console.error("Error deleting policy:", error.response?.data || error.message);
    throw error;
  }
};

// Delete a client by ID
export const deleteClientById = async (clientId: number) => {
  try {
    const res = await API.delete(`/clients/${clientId}`);
    return res.data;
  } catch (error: any) {
    console.error("Error deleting client:", error.response?.data || error.message);
    throw error;
  }
};

export default API;
