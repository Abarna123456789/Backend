const mysql = require("mysql2");

const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "",
    database: "newproject"
});

db.connect((err) => {
    if (err) {
        console.error("Database connection failed:", err);
        process.exit(1); // Exit if database connection fails
    } else {
        console.log("MySQL Connected Successfully");
    }
});

module.exports = db;