import { pool } from "../db.js";

export const getPoliciesByClient = async (req, res) => {
  const { clientId } = req.params;
  try {
    const result = await pool.request()
      .input("ClientID", clientId)
      .query("SELECT * FROM Policies WHERE ClientID = @ClientID");
    res.json(result.recordset);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server Error" });
  }
};
