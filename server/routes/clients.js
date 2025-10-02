import express from "express";
import { fetchClientDetails } from "../controllers/clients.js";

const router = express.Router();

router.get("/", getClients);
router.get("/:clientId", fetchClientDetails);

export default router;
