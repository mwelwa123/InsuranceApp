// server/db.js
import dotenv from "dotenv";
import sql from "mssql";

dotenv.config();

const config = {
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  server: process.env.DB_SERVER,
  database: process.env.DB_DATABASE,
  options: {
    encrypt: true, // for Azure
    trustServerCertificate: true // change to false for production
  },
};

export const pool = new sql.ConnectionPool(config);
export const poolConnect = pool.connect();

export { sql };

