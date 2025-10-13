import { pool } from "../db.js";

export const getMainClaimTypes = async (req, res) => {
  try {
    const result = await pool.request().query(
      "SELECT * FROM dbo.ClaimTypes WHERE ParentClaimTypeID IS NULL"
    );
    res.json(result.recordset);
  } catch (err) {
    console.error("Error fetching main claim types:", err);
    res.status(500).json({ message: "Server error" });
  }
};


// Get sub claim types for a main type
export const getSubClaimTypes = async (req, res) => {
  try {
    const { mainTypeId } = req.params;
    const result = await pool
      .request()
      .input("mainTypeId", mainTypeId)
      .query(
        "SELECT * FROM dbo.ClaimTypes WHERE ParentClaimTypeID = @mainTypeId"
      );
    res.json(result.recordset);
  } catch (err) {
    console.error("Error fetching sub claim types:", err);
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

    const result = await pool
      .request()
      .input("FirstName", FirstName)
      .input("LastName", LastName)
      .input("Email", Email)
      .input("Phone", Phone)
      .input("DateOfBirth", DateOfBirth)
      .input("Gender", Gender)
      .query(
        "INSERT INTO dbo.Clients (FirstName, LastName, Email, Phone, DateOfBirth, Gender) VALUES (@FirstName, @LastName, @Email, @Phone, @DateOfBirth, @Gender)"
      );

    res.status(201).json({ message: "Client added successfully" });
  } catch (err) {
    console.error("Error adding client:", err);
    res.status(500).json({ message: "Server error" });
  }
};  
