import { pool } from "../db.js";

// Get all policies
export const getAllPolicies = async (req, res) => {
  try {
    const result = await pool.request().query("SELECT * FROM Policies"); // Adjust table name if needed
    res.json(result.recordset);
  } catch (err) {
    console.error("DB Error:", err);
    res.status(500).json({ error: "Server error" });
  }
};

// Get policies by client ID
export const getPoliciesByClient = async (req, res) => {
  const clientId = req.params.clientId;
  try {
    const result = await pool.request()
      .input("clientId", clientId)
      .query("SELECT * FROM Policies WHERE ClientID = @clientId"); // Adjust column/table name
    res.json(result.recordset);
  } catch (err) {
    console.error("DB Error:", err);
    res.status(500).json({ error: "Server error" });
  }
};
