import express from "express";
import upload from "../../middlewares/uploadMiddlewares.js"; // Multer setup
import {
  createClaim,
  getClaimById,
  getClaims,
  getClaimsByClient, // <-- import the new controller function
} from "../controllers/claims.js"; // Import all functions you use

const router = express.Router();

// Fetch all claims
router.get("/", getClaims);

// Fetch single claim by ID
router.get("/:claimId", getClaimById);

// ✅ Fetch claims by client ID
router.get("/client/:clientId", getClaimsByClient);

// Create claim with file uploads
router.post(
  "/",
  upload.fields([
    { name: "nrcFront", maxCount: 1 },
    { name: "nrcBack", maxCount: 1 },
    { name: "liveImage", maxCount: 1 },
    { name: "bankForm", maxCount: 1 },
  ]),
  createClaim
);

export default router;
