const db = require("./db");
const bcrypt = require("bcryptjs");

// Function 1: Get all users
async function getAllUsers() {
    try {
        const [rows] = await db.query(
            `SELECT userId, name, email, phone,
                    designation, role, status
             FROM users`
        );

        return rows;

    } catch (error) {
        console.error("Error fetching users:", error.message);
        return [];
    }
}

// Function 2: Get user by ID
async function getUserById(userId) {
    try {
        const [rows] = await db.query(
            `SELECT userId, name, email, phone,
                    designation, role, status
             FROM users WHERE userId = ?`,
            [userId]
        );

        return rows.length > 0 ? rows[0] : null;

    } catch (error) {
        console.error("Error fetching user by ID:", error.message);
        return null;
    }
}

// Function 3: Get user by email
async function getUserByEmail(email) {
    try {
        const [rows] = await db.query(
            `SELECT userId, name, email, phone,
                    designation, role, status
             FROM users WHERE email = ?`,
            [email]
        );

        return rows.length > 0 ? rows[0] : null;

    } catch (error) {
        console.error("Error fetching user by email:", error.message);
        return null;
    }
}

// Function 4: Create a new user
async function createUser(name, email, password, phone, designation, role) {
    try {
        const hashedPassword = await bcrypt.hash(password, 12);

        const [result] = await db.query(
            `INSERT INTO users
             (name, email, password, phone, designation, role)
             VALUES (?, ?, ?, ?, ?, ?)`,
            [name, email, hashedPassword, phone, designation, role]
        );

        return result.insertId;

    } catch (error) {
        console.error("Error creating user:", error.message);
        return null;
    }
}

// Function 5: Update user details
async function updateUser(userId, name, phone, designation) {
    try {
        const [result] = await db.query(
            `UPDATE users
             SET name = ?, phone = ?, designation = ?
             WHERE userId = ?`,
            [name, phone, designation, userId]
        );

        return result.affectedRows;

    } catch (error) {
        console.error("Error updating user:", error.message);
        return 0;
    }
}

// Function 6: Update user status
async function updateUserStatus(userId, status) {
    try {
        const [result] = await db.query(
            "UPDATE users SET status = ? WHERE userId = ?",
            [status, userId]
        );

        return result.affectedRows;

    } catch (error) {
        console.error("Error updating user status:", error.message);
        return 0;
    }
}

// Function 7: Delete user
async function deleteUser(userId) {
    try {
        const [result] = await db.query(
            "DELETE FROM users WHERE userId = ?",
            [userId]
        );

        return result.affectedRows;

    } catch (error) {
        console.error("Error deleting user:", error.message);
        return 0;
    }
}

// Export all seven functions
module.exports = {
    getAllUsers,
    getUserById,
    getUserByEmail,
    createUser,
    updateUser,
    updateUserStatus,
    deleteUser
};