const db = require("../config/db");

// 1. Create User
const createUser = (name, email, number, dob, callback) => {
    const sql = "INSERT INTO users (name, email, number, dob) VALUES (?, ?, ?, ?)";
    db.query(sql, [name, email, number, dob], callback);
};

// 2. Fetch All Employees
const getAllEmployees = (callback) => {
    const sql = "SELECT * FROM users ORDER BY id DESC";
    db.query(sql, callback);
};

// 3. Update Existing Employee
const updateEmployee = (id, name, email, number, dob, callback) => {
    const sql = "UPDATE users SET name = ?, email = ?, number = ?, dob = ? WHERE id = ?";
    db.query(sql, [name, email, number, dob, id], callback);
};

// 4. Delete Employee
const deleteEmployee = (id, callback) => {
    const sql = "DELETE FROM users WHERE id = ?";
    db.query(sql, [id], callback);
};

module.exports = {
    createUser,
    getAllEmployees,
    updateEmployee,
    deleteEmployee
};