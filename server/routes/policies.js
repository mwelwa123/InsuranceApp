// routes/policies.js
import express from "express";
import { pool } from "../db.js";

const router = express.Router();

// GET all policies (optional)
router.get("/", async (req, res) => {
  try {
    const result = await pool.request().query("SELECT * FROM Policies");
    res.json(result.recordset);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server Error" });
  }
});

// GET policies by client ID
router.get("/client/:clientId", async (req, res) => {
  const { clientId } = req.params;
  try {
    const result = await pool.request()
      .input("ClientID", clientId)
      .query("SELECT * FROM Policies WHERE ClientID = @ClientID");

    if (!result.recordset.length) {
      return res.status(404).json({ message: "No policies found for this client" });
    }

    res.json(result.recordset);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server Error" });
  }
});

// DELETE a policy by ID
router.delete("/:policyId", async (req, res) => {
  const { policyId } = req.params;
  try {
    const result = await pool.request()
      .input("PolicyID", policyId)
      .query("DELETE FROM Policies WHERE PolicyID = @PolicyID");

    if (result.rowsAffected[0] === 0) {
      return res.status(404).json({ message: "Policy not found" });
    }

    res.json({ message: "Policy deleted successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server Error" });
  }
});

export default router;
