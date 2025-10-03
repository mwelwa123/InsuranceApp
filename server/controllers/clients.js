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

// Get client details including policies
export const  getClientDetails = async (req, res) => {
  const { clientId } = req.params;
  try {
    const clientResult = await pool.request()
      .input("ClientID", clientId)
      .query("SELECT * FROM Clients WHERE ClientID = @ClientID");

    const policiesResult = await pool.request()
      .input("ClientID", clientId)
      .query("SELECT * FROM Policies WHERE ClientID = @ClientID");

    res.json({
      ...clientResult.recordset[0],
      Policies: policiesResult.recordset
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server Error" });
  }
};
