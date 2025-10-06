import { pool } from "../db.js";

// Get all clients
export const getClients = async (req, res) => {
  try {
    const result = await pool.request().query("SELECT * FROM Clients");
    res.json(result.recordset);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server Error" });
  }
};

// Fetch client + all policies
export const fetchClientDetails = async (req, res) => {
  const { clientId } = req.params;
  try {
    // Get client info
    const clientResult = await pool.request()
      .input("ClientID", clientId)
      .query("SELECT * FROM Clients WHERE ClientID = @ClientID");

    if (!clientResult.recordset.length)
      return res.status(404).json({ message: "Client not found" });

    // Get policies for that client
    const policiesResult = await pool.request()
      .input("ClientID", clientId)
      .query("SELECT * FROM Policies WHERE ClientID = @ClientID");

    // Return client + policies
    res.json({
      ...clientResult.recordset[0],
      Policies: policiesResult.recordset,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server Error" });
  }
};
