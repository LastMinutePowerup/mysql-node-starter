import mysql from "mysql2/promise";
import dotenv from "dotenv";

dotenv.config();

//  #1. Connect to mysql server
const db = await mysql.createConnection({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
});

console.log("Connected to MySQL server successfully!");

// #2. Create a database
// await db.query("CREATE DATABASE IF NOT EXISTS mydb");
// console.log(await db.execute("show databases"));
// await db.execute(`CREATE DATABASE IF NOT EXISTS mydb`);
// console.log(await db.execute("show databases"));

// console.log("Database created successfully!");

// #3 : then we will create a table in the database
// await db.execute(`
//         CREATE TABLE users(
//             id INT PRIMARY KEY AUTO_INCREMENT,
//             name VARCHAR(255) NOT NULL,
//             email VARCHAR(255) NOT NULL UNIQUE,
//             password VARCHAR(255) NOT NULL
//         );
//     `);

//? 4 : Perform CRUD operations
// !insert 
// ! using inline values NOT Recommended
// await db.execute(`
//         INSERT INTO users(name, email, password) VALUES
//         ('Kumaar','kumaar_ananthagiri@gmail.com','1234567890')
//     `);

// * Using Prepared Statements (Recommended)
// await db.execute(`
//         INSERT INTO users(name, email, password) VALUES
//         (?,?,?)
//     `,['Karthik','karthik_arige@gmail.com','1234554620']);

// const values = [
//     ['Ram','ram_giri@gmail.com','1234567890'],
//     ['Shyam','shyam_giri@gmail.com','0987654321'],
//     ['Hari','hari_giri@gmail.com','14567890'],
//     ['Giri','giri_ananth@gmail.com','1234567890']
// ];
 
// await db.execute("INSERT INTO users(name, email, password) VALUES ?", [values]); // error
// await db.query("INSERT INTO users(name, email, password) VALUES ?", [values]);


// !Read

// const rows = await db.execute(`select * from users`);
// console.log(rows);
// [
//   [
//     {
//       id: 1,
//       name: 'Kumaar',
//       email: 'kumaar_ananthagiri@gmail.com',
//       password: '1234567890'
//     }
//   ],
//   [
//     `id` INT NOT NULL PRIMARY KEY AUTO_INCREMENT,
//     `name` VARCHAR(255) NOT NULL,
//     `email` VARCHAR(255) NOT NULL UNIQUE_KEY,
//     `password` VARCHAR(255) NOT NULL
//   ]
// ]

const [rows] = await db.execute(`select * from users`); // [row,field]
console.log(rows);

//! Update
// * Synatax
// UPDATE table_name
// SET column1 = value1, column2 = value2, ...
// WHERE condition;

// try {
//     const [rows] = await db.execute(
//         "update users set name='Karthik arige' where email='karthik_arige@gmail.com'"
//     );

//     console.log("All Users:", rows);
// } catch (error) {
//     console.error(error);
// }

// try {
//     const [rows] = await db.execute(
//         "update users set name=? where email=? ",['Hemanth arige', 'karthik_arige@gmail.com']
//     );

//     console.log("All Users:", rows);
// } catch (error) {
//     console.error(error);
// }


//? Syntax

// DELETE FROM table_name
// WHERE condition;

// try {
//     const [rows] = await db.execute(
//         "DELETE FROM users where email='karthik_arige@gmail.com'"
//     );

//     console.log("All Users:", rows);
// } catch (error) {
//     console.error(error);
// }

// try {
//     const [rows] = await db.execute(
//         "DELETE FROM users where email= ?", ['karthik_arige@gmail.com']
//     );

//     console.log("All Users:", rows);
// } catch (error) {
//     console.error(error);
// }