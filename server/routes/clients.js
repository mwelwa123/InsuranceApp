import express from "express";
import { fetchClientDetails, getClients } from "../controllers/clients.js";

const router = express.Router();

// GET all clients
router.get("/", getClients);

// GET single client with policies
router.get("/:clientId", fetchClientDetails);
//router.get("/:clientId/policies", policies);

export default router;
