import { pool } from "../db.js";

export const getClaims = async (req, res) => {
  try {
    const result = await pool.request().query("SELECT * FROM Claims");
    res.json(result.recordset);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server Error" });
  }
};

export const getClaimById = async (req, res) => {
  const { claimId } = req.params;
  try {
    const result = await pool.request()
      .input("ClaimID", claimId)
      .query("SELECT * FROM Claims WHERE ClaimID = @ClaimID");
    res.json(result.recordset[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server Error" });
  }
};

export const createClaim = async (req, res) => {
  const { PolicyID, ClaimTypeID, NRCFile, PassportFile, BankFormFile, ProofOfDeathFile } = req.body;
  try {
    await pool.request()
      .input("PolicyID", PolicyID)
      .input("ClaimTypeID", ClaimTypeID)
      .input("NRCFile", NRCFile)
      .input("PassportFile", PassportFile)
      .input("BankFormFile", BankFormFile)
      .input("ProofOfDeathFile", ProofOfDeathFile)
      .query(`
        INSERT INTO Claims (PolicyID, ClaimTypeID, NRCFile, PassportFile, BankFormFile, ProofOfDeathFile)
        VALUES (@PolicyID, @ClaimTypeID, @NRCFile, @PassportFile, @BankFormFile, @ProofOfDeathFile)
      `);
    res.status(201).json({ message: "Claim created successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server Error" });
  }
};
