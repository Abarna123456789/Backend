const express = require("express");
const router = express.Router();
const userController = require("../controllers/userController");

// Endpoints mapped to controller routines
router.post("/register", userController.createUser);      // POST /api/users/register
router.get("/employee", userController.getEmployees);    // GET /api/users/employee
router.put("/edit/:id", userController.editUser);        // PUT /api/users/edit/:id
router.delete("/delete/:id", userController.deleteUser); // DELETE /api/users/delete/:id

module.exports = router;