import { pool } from "../db.js";

// ✅ Get all claims
export const getClaims = async (req, res) => {
  try {
    const result = await pool.request().query("SELECT * FROM Claims");
    res.json(result.recordset);
  } catch (err) {
    console.error("Error fetching claims:", err);
    res.status(500).json({ message: "Server Error" });
  }
};

// ✅ Get claim by ID
export const getClaimById = async (req, res) => {
  const { claimId } = req.params;
  try {
    const result = await pool.request()
      .input("ClaimID", claimId)
      .query("SELECT * FROM Claims WHERE ClaimID = @ClaimID");

    if (result.recordset.length === 0) {
      return res.status(404).json({ message: "Claim not found" });
    }

    res.json(result.recordset[0]);
  } catch (err) {
    console.error("Error fetching claim:", err);
    res.status(500).json({ message: "Server Error" });
  }
};

// ✅ Get claims for a specific client
export const getClaimsByClient = async (req, res) => {
  const { clientId } = req.params;
  try {
    const result = await pool.request()
      .input("ClientID", clientId)
      .query("SELECT * FROM Claims WHERE ClientID = @ClientID");

    if (result.recordset.length === 0) {
      return res.status(404).json({ message: "No claims found for this client" });
    }

    res.json(result.recordset);
  } catch (err) {
    console.error("Error fetching claims by client:", err);
    res.status(500).json({ message: "Server Error" });
  }
};




// ✅ Create claim (supports file uploads)
export const createClaim = async (req, res) => {
  try {
    const { PolicyID, ClaimTypeID } = req.body;
    if (!PolicyID || !ClaimTypeID) {
      return res.status(400).json({ message: "PolicyID and ClaimTypeID are required" });
    }

    // Extract uploaded file paths (if any)
    const NRCFrontFile = req.files?.nrcFront ? req.files.nrcFront[0].path : null;
    const NRCBackFile = req.files?.nrcBack ? req.files.nrcBack[0].path : null;
    const LiveImageFile = req.files?.liveImage ? req.files.liveImage[0].path : null;
    const BankFormFile = req.files?.bankForm ? req.files.bankForm[0].path : null;

    await pool.request()
      .input("PolicyID", PolicyID)
      .input("ClaimTypeID", ClaimTypeID)
      .input("NRCFrontFile", NRCFrontFile)
      .input("NRCBackFile", NRCBackFile)
      .input("LiveImageFile", LiveImageFile)
      .input("BankFormFile", BankFormFile)
      .query(`
        INSERT INTO Claims (PolicyID, ClaimTypeID, NRCFrontFile, NRCBackFile, LiveImageFile, BankFormFile)
        VALUES (@PolicyID, @ClaimTypeID, @NRCFrontFile, @NRCBackFile, @LiveImageFile, @BankFormFile)
      `);

    res.status(201).json({ message: "Claim created successfully" });
  } catch (err) {
    console.error("Error creating claim:", err);
    res.status(500).json({ message: "Server Error" });
  }
};
