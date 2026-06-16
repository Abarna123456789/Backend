const userModel = require("../models/userModel");

// POST: Create User with department, role, photo
exports.createUser = (req, res) => {
    const { name, email, number, dob, department, role, photo } = req.body;
    
    console.log("📝 Received data:", { name, email, number, dob, department, role, photo: photo ? "Yes" : "No" });
    
    // Validation - only name, email, number are required
    if (!name || !email || !number) {
        return res.status(400).json({ 
            success: false,
            message: "Name, email and phone number are required" 
        });
    }
    
    // Email format validation
    const emailRegex = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/;
    if (!emailRegex.test(email)) {
        return res.status(400).json({
            success: false,
            message: "Please enter a valid email address"
        });
    }
    
    userModel.createUser(name, email, number, dob, department, role, photo, (err, result) => {
        if (err) {
            console.error("❌ Database insert error:", err);
            if (err.code === 'ER_DUP_ENTRY') {
                return res.status(400).json({ 
                    success: false,
                    message: "Email already exists" 
                });
            }
            return res.status(500).json({ 
                success: false,
                message: "Database insert error",
                error: err.message 
            });
        }
        
        console.log("✅ User created with ID:", result.insertId);
        res.status(201).json({ 
            success: true,
            message: "User registered successfully!", 
            userId: result.insertId 
        });
    });
};

// GET: Fetch Employees 
exports.getEmployees = (req, res) => {
    console.log("📋 Fetching all employees");
    
    userModel.getAllEmployees((err, results) => {
        if (err) {
            console.error("❌ Database read error:", err);
            return res.status(500).json({ 
                success: false,
                message: "Failed to read data",
                error: err.message 
            });
        }
        
        console.log(`✅ Found ${results.length} employees`);
        res.status(200).json({ 
            success: true,
            data: results,
            count: results.length 
        });
    });
};

// PUT: Edit User with department, role, photo
exports.editUser = (req, res) => {
    const { id } = req.params;
    const { name, email, number, dob, department, role, photo } = req.body;
    
    console.log(`✏️ Updating user ID ${id}:`, { name, email, department, role });
    
    if (!name || !email || !number) {
        return res.status(400).json({ 
            success: false,
            message: "Name, email and phone number are required" 
        });
    }
    
    userModel.updateEmployee(id, name, email, number, dob, department, role, photo, (err, result) => {
        if (err) {
            console.error("❌ Update error:", err);
            if (err.code === 'ER_DUP_ENTRY') {
                return res.status(400).json({ 
                    success: false,
                    message: "Email already exists" 
                });
            }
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
        
        console.log(`✅ User ID ${id} updated successfully`);
        res.status(200).json({ 
            success: true,
            message: "Employee updated successfully!" 
        });
    });
};

// DELETE: Remove User
exports.deleteUser = (req, res) => {
    const { id } = req.params;
    
    console.log(`🗑️ Deleting user ID ${id}`);
    
    userModel.deleteEmployee(id, (err, result) => {
        if (err) {
            console.error("❌ Delete error:", err);
            return res.status(500).json({ 
                success: false,
                message: "Database delete failure",
                error: err.message 
            });
        }
        
        if (result.affectedRows === 0) {
            return res.status(404).json({ 
                success: false,
                message: "User not found with id: " + id 
            });
        }
        
        console.log(`✅ User ID ${id} deleted successfully`);
        res.status(200).json({ 
            success: true,
            message: "Employee deleted successfully!" 
        });
    });
};