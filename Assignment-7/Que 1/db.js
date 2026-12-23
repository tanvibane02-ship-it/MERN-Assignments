const mysql = require("mysql2/promise");
const fs = require("fs");
const path = require("path");

const db = mysql.createPool({
    host: "localhost",
    port: 3306,
    user: "root",
    password: "root123",
    database: "course_management",

    waitForConnections: true,
    connectionLimit: 10,

    ssl: {
        ca: fs.readFileSync(path.join(__dirname, "ca.pem")),
        rejectUnauthorized: true
    }
});

module.exports = db;