import express from "express";
import { fetchClientDetails, fetchClients } from "../controllers/clients.js";

const router = express.Router();

router.get("/", fetchClients);
router.get("/:clientId", fetchClientDetails);

export default router;
