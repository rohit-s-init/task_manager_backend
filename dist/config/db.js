import mysql from "mysql2/promise";
import dotenv from "dotenv";
dotenv.config();
const isProduction = process.env.NODE_ENV === "production";
const config = {
    host: process.env.DB_HOST || "localhost",
    port: parseInt(process.env.DB_PORT || "4000"),
    user: process.env.DB_USERNAME || "root",
    password: process.env.DB_PASSWORD || "password",
    database: process.env.DB_DATABASE || "database",
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0,
    ...(isProduction && {
        ssl: {
            rejectUnauthorized: true
        }
    })
};
const pool = mysql.createPool(config);
export default pool;
//# sourceMappingURL=db.js.map