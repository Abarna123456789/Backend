const userModel = require("../models/userModel");

// POST: Create User
exports.createUser = (req, res) => {
    const { name, email, number, dob } = req.body;
    
    // Validation
    if (!name || !email || !number || !dob) {
        return res.status(400).json({ 
            success: false,
            message: "All form fields are required (name, email, number, dob)" 
        });
    }
    
    userModel.createUser(name, email, number, dob, (err, result) => {
        if (err) {
            console.error("Database insert error:", err);
            return res.status(500).json({ 
                success: false,
                message: "Database insert error",
                error: err.message 
            });
        }
        res.status(201).json({ 
            success: true,
            message: "User data submitted successfully!", 
            userId: result.insertId 
        });
    });
};

// GET: Fetch Employees 
exports.getEmployees = (req, res) => {
    userModel.getAllEmployees((err, results) => {
        if (err) {
            console.error("Database read error:", err);
            return res.status(500).json({ 
                success: false,
                message: "Failed to read data",
                error: err.message 
            });
        }
        res.status(200).json({ 
            success: true,
            data: results,
            count: results.length 
        });
    });
};

// PUT: Edit User
exports.editUser = (req, res) => {
    const { id } = req.params;
    const { name, email, number, dob } = req.body;
    
    if (!name || !email || !number || !dob) {
        return res.status(400).json({ 
            success: false,
            message: "All fields are required for update" 
        });
    }
    
    userModel.updateEmployee(id, name, email, number, dob, (err, result) => {
        if (err) {
            console.error("Update error:", err);
            return res.status(500).json({ 
                success: false,
                message: "Failed to update record",
                error: err.message 
            });
        }
        
        if (result.affectedRows === 0) {
            return res.status(404).json({ 
                success: false,
                message: "User not found with id: " + id 
            });
        }
        
        res.status(200).json({ 
            success: true,
            message: "Employee profile details modified successfully!" 
        });
    });
};

// DELETE: Remove User
exports.deleteUser = (req, res) => {
    const { id } = req.params;
    
    userModel.deleteEmployee(id, (err, result) => {
        if (err) {
            console.error("Delete error:", err);
            return res.status(500).json({ 
                success: false,
                message: "Database row delete failure",
                error: err.message 
            });
        }
        
        if (result.affectedRows === 0) {
            return res.status(404).json({ 
                success: false,
                message: "User not found with id: " + id 
            });
        }
        
        res.status(200).json({ 
            success: true,
            message: "Employee profile Deleted Successfully" 
        });
    });
};