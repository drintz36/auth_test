import { Pool } from "pg";
import dotenv from 'dotenv';
import { Sequelize } from "sequelize";

dotenv.config()

// const pool = new Pool({
//     host: process.env.DB_HOST,
//     port: process.env.DB_PORT,
//     database: process.env.DB_NAME,
//     user: process.env.DB_USER,
//     password: process.env.DB_PASSWORD
// })

// pool.on("connect", () => {
//     console.log('connected to database');
// })

// pool.on("error", (err) => {
//     console.error('db error: ', err);
// })


const sequelize = new Sequelize(
    process.env.DB_NAME,
    process.env.DB_USER,
    process.env.DB_PASSWORD,
    {
        host: process.env.DB_HOST,
        dialect: "postgres",
    }
);
export default sequelize;

