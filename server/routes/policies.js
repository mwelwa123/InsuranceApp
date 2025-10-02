import express from "express";
import { getAllPolicies, getPoliciesByClient } from "../controllers/policies.js";

const router = express.Router();

// Get all policies
router.get("/", getAllPolicies);

// Get policies by client ID
router.get("/client/:clientId", getPoliciesByClient);

export default router;
