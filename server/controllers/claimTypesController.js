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
