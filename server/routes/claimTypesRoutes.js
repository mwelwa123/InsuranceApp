import express from "express";
import { addClient, getMainClaimTypes, getSubClaimTypes } from "../controllers/claimTypesController.js";

const router = express.Router();

router.get("/main", getMainClaimTypes);
router.get("/sub/:mainTypeId", getSubClaimTypes);
router.post("/addClient", addClient);


export default router;
