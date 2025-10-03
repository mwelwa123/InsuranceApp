import express from "express";
import { getClientDetails, getClients } from "../controllers/clients.js";

const router = express.Router();

// All clients
router.get("/", getClients);

// Client details + policies
router.get("/:clientId",  getClientDetails);

export default router;
