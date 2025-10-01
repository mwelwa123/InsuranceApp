import express from "express";
import { getMainClaimTypes, getSubClaimTypes } from "../controllers/claimTypesController.js";

const router = express.Router();

router.get("/main", getMainClaimTypes);
router.get("/sub/:mainTypeId", getSubClaimTypes);

export default router;
