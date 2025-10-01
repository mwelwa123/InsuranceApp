import express from "express";
import { getPoliciesByClient } from "../controllers/policies.js";

const router = express.Router();

router.get("/client/:clientId", getPoliciesByClient);

export default router;
