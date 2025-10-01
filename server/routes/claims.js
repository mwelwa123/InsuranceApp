import express from "express";
import { createClaim, getClaimById, getClaims } from "../controllers/claims.js";

const router = express.Router();

router.get("/", getClaims);
router.get("/:claimId", getClaimById);
router.post("/", createClaim);

export default router;
