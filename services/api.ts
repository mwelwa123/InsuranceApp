import axios from "axios";
import { Platform } from "react-native";

let baseURL = "";

if (Platform.OS === "android") {
  baseURL = "http://10.0.2.2:5000/api";
} 
else if (Platform.OS === "ios") {
  baseURL = "http://10.200.10.185:5000/api";
} 
else {
  baseURL = "http://10.200.10.185:5000/api"; // Physical device
}

const API = axios.create({
  baseURL,
  timeout: 5000,
});


export const fetchClients = async () => {
  const res = await API.get("http://10.200.10.185:5000/api/clients"); // calls /api/clients
  return res.data;
};

export const fetchClaims = async () => {
  const res = await API.get ("/claims");
  return res.data;
};

export const fetchAllPolicies = async () => {
  const res = await API.get("/policies"); // calls /api/policies
  return res.data;
};

export const fetchPoliciesByClient = async (clientId: number) => {
  const res = await API.get(`/policies/client/${clientId}`); // fixed route
  return res.data;
};

export const fetchClientDetails = async (clientId: number) => {
  const res = await API.get(`/clients/${clientId}`); // calls /api/clients/:clientId
  return res.data;
};


export const fetchClaimsByPolicy = async (policyId: number) => {
  const res = await API.get(`/claims/${policyId}`); 
  return res.data;
};

export const fetchClaimTypes = async () => {
  const res = await API.get("/claimTypes");
  return res.data;
};

export default API;
