const express = require("express");
const cors = require("cors");
const db = require("./config/db");
const userRoutes = require("./routes/userRoutes");

const app = express();

// CORS configuration
const corsOptions = {
    origin: ["http://localhost:3000"], // Add your frontend ports
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"],
    credentials: true
};

// Middleware

app.use(cors(corsOptions));
app.use(express.json({ limit: '10mb' }));  // Increased limit for base64 images
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Test route
app.get("/", (req, res) => {
    res.json({ 
        message: "Backend API is running successfully!",
        endpoints: {
            createUser: "POST /api/users/register",
            getEmployees: "GET /api/users/employee",
            updateUser: "PUT /api/users/edit/:id",
            deleteUser: "DELETE /api/users/delete/:id"
        }
    });
});

// API routes
app.use("/api/users", userRoutes);

// Error handling middleware
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ 
        success: false,
        message: "Something went wrong!", 
        error: err.message 
    });
});

// 404 handler
app.use((req, res) => {
    res.status(404).json({ 
        success: false,
        message: "Route not found" 
    });
});

const PORT = 5000;
app.listen(PORT, () => {
    console.log(`🚀 Server running on port ${PORT}`);
    console.log(`📡 Test the API at: http://localhost:${PORT}`);
    console.log(`📋 Endpoints:`);
    console.log(`   POST   http://localhost:${PORT}/api/users/register`);
    console.log(`   GET    http://localhost:${PORT}/api/users/employee`);
    console.log(`   PUT    http://localhost:${PORT}/api/users/edit/:id`);
    console.log(`   DELETE http://localhost:${PORT}/api/users/delete/:id`);
});