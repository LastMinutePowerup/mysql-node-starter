import mysql from "mysql2/promise";
import dotenv from "dotenv";

dotenv.config();

//  #1. Connect to mysql server
const db = await mysql.createConnection({
     host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME
  
});

console.log("Connected to MySQL server successfully!");

// #2. Create a database
// await db.query("CREATE DATABASE IF NOT EXISTS mydb");
// console.log(await db.execute("show databases"));
// await db.execute(`CREATE DATABASE IF NOT EXISTS mydb`);
// console.log(await db.execute("show databases"));
 

// console.log("Database created successfully!");

// #3 : then we will create a table in the database
