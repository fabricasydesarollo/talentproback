import { Sequelize } from "sequelize";
import { readFileSync } from "fs";
import { fileURLToPath } from "url";
import { dirname, join } from "path";
import dotenv from "dotenv"; 
import { loadSecrets } from "./secrets.js";

dotenv.config(); 

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const secretCache = await loadSecrets();

const db = new Sequelize({
  dialect: "mysql",
  database: secretCache.DB_NAME,
  username: secretCache.DB_USER,
  password: secretCache.DB_PASSWORD,
  host: process.env.DB_HOST,
  port: 3306,
  logging: false,
  dialectOptions: {
    ssl: {
      rejectUnauthorized: true,
      ca: readFileSync(join(__dirname, "../certs/DigiCertGlobalRootG2.crt.pem"), "utf8")
    }
  },
});

export default db;