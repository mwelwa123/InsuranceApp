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
    const policyResult = await pool.request()
      .input("ClientID", clientId)
      .query("SELECT * FROM Policies WHERE ClientID = @ClientID");

    res.json({
      client: clientResult.recordset[0],
      policies: policyResult.recordset
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

// Get policies only (standalone route)
export const getPoliciesByClient = async (req, res) => {
  try {
    const { clientId } = req.params;
    const result = await pool.request()
      .input("ClientID", clientId)
      .query("SELECT * FROM Policies WHERE ClientID = @ClientID");

    res.json(result.recordset);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

// Add a new client
export const addClient = async (req, res) => {
  try {
    const { FirstName, LastName, Email, Phone, DateOfBirth, Gender } = req.body;

    if (!FirstName || !LastName || !Email || !Phone || !DateOfBirth || !Gender) {
      return res.status(400).json({ message: "All fields are required" });
    }

    await pool
      .request()
      .input("FirstName", FirstName)
      .input("LastName", LastName)
      .input("Email", Email)
      .input("Phone", Phone)
      .input("DateOfBirth", DateOfBirth)
      .input("Gender", Gender)
      .query(`
        INSERT INTO Clients (FirstName, LastName, Email, Phone, DateOfBirth, Gender)
        VALUES (@FirstName, @LastName, @Email, @Phone, @DateOfBirth, @Gender)
      `);

    res.status(201).json({ message: "Client added successfully" });
  } catch (err) {
    console.error("Error adding client:", err);
    res.status(500).json({ message: "Server error" });
  }
};

// Update client info
export const updateClient = async (req, res) => {
  const { clientId } = req.params;
  const { FirstName, LastName, Email, Phone, DateOfBirth } = req.body;

  if (!FirstName || !LastName || !Email || !Phone || !DateOfBirth) {
    return res.status(400).json({ message: "All fields are required" });
  }

  try {
    const result = await pool.request()
      .input("ClientID", clientId)
      .input("FirstName", FirstName)
      .input("LastName", LastName)
      .input("Email", Email)
      .input("Phone", Phone)
      .input("DateOfBirth", DateOfBirth)
      .query(`
        UPDATE Clients
        SET FirstName = @FirstName,
            LastName = @LastName,
            Email = @Email,
            Phone = @Phone,
            DateOfBirth = @DateOfBirth
        WHERE ClientID = @ClientID
      `);

    if (result.rowsAffected[0] === 0) {
      return res.status(404).json({ message: "Client not found" });
    }

    res.json({ message: "Client updated successfully" });
  } catch (err) {
    console.error("Error updating client:", err);
    res.status(500).json({ message: "Server error" });
  }
};

// Delete a client
export const deleteClient = async (req, res) => {
  const { clientId } = req.params;

  try {
    const result = await pool.request()
      .input("ClientID", clientId)
      .query("DELETE FROM Clients WHERE ClientID = @ClientID");

    if (result.rowsAffected[0] === 0) {
      return res.status(404).json({ message: "Client not found" });
    }

    res.json({ message: "Client deleted successfully" });
  } catch (err) {
    console.error("Error deleting client:", err);
    res.status(500).json({ message: "Server error" });
  }
};
