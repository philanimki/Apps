const mysql = require("mysql2/promise");

const pool = mysql.createPool({
    host: "localhost",
    user: "root",
    password: "@Isisa()2021",
    database: "db_assignment",
    waitForConnections: true,
    connectionLimit: 100,
    queueLimit: 0
});

module.exports = pool;