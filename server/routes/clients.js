import express from "express";
import {
    addClient,
    deleteClient,
    fetchClientDetails,
    getClients,
    getPoliciesByClient,
    updateClient,
} from "../controllers/clients.js";

const router = express.Router();

// all clients
router.get("/", getClients);

// single client with policies

router.get("/:clientId", fetchClientDetails);

// policy for a single client
router.get("/:clientId/policies", getPoliciesByClient);

//  add new client
router.post("/", addClient);

// update operation
router.put("/:clientId", updateClient);

// Delete operation
router.delete("/:clientId", deleteClient);     



export default router;
