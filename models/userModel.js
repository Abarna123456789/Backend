const db = require("../config/db");

// 1. Create User with department, role, photo
const createUser = (name, email, number, dob, department, role, photo, callback) => {
    const sql = `INSERT INTO users (name, email, number, dob, department, role, photo, created_at) 
                 VALUES (?, ?, ?, ?, ?, ?, ?, NOW())`;
    db.query(sql, [name, email, number, dob || null, department || null, role || null, photo || null], callback);
};

// 2. Fetch All Employees
const getAllEmployees = (callback) => {
    const sql = "SELECT * FROM users ORDER BY id DESC";
    db.query(sql, callback);
};

// 3. Update Existing Employee with department, role, photo
const updateEmployee = (id, name, email, number, dob, department, role, photo, callback) => {
    const sql = `UPDATE users SET 
                 name = ?, email = ?, number = ?, dob = ?, 
                 department = ?, role = ?, photo = ? 
                 WHERE id = ?`;
    db.query(sql, [name, email, number, dob || null, department || null, role || null, photo || null, id], callback);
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