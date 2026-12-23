const db = require("../Que 1/db");

// Function 1: Get all modules
async function getAllModules() {
    const [rows] = await db.query("SELECT * FROM modules");
    return rows;
}

// Function 2: Get module by ID
async function getModuleById(moduleId) {
    const [rows] = await db.query(
        "SELECT * FROM modules WHERE moduleId = ?",
        [moduleId]
    );

    return rows.length > 0 ? rows[0] : null;
}

// Function 3: Get modules by course
async function getModulesByCourse(courseId) {
    const [rows] = await db.query(
        "SELECT * FROM modules WHERE courseId = ?",
        [courseId]
    );

    return rows;
}

// Function 4: Create module
async function createModule(courseId, moduleName, description, plannedHours) {
    const [result] = await db.query(
        `INSERT INTO modules
         (courseId, moduleName, description, plannedHours)
         VALUES (?, ?, ?, ?)`,
        [courseId, moduleName, description, plannedHours]
    );

    return result.insertId;
}

// Function 5: Update module
async function updateModule(moduleId, moduleName, description, plannedHours) {
    const [result] = await db.query(
        `UPDATE modules
         SET moduleName = ?, description = ?, plannedHours = ?
         WHERE moduleId = ?`,
        [moduleName, description, plannedHours, moduleId]
    );

    return result.affectedRows;
}

// Function 6: Update module status
async function updateModuleStatus(moduleId, status) {
    const [result] = await db.query(
        "UPDATE modules SET status = ? WHERE moduleId = ?",
        [status, moduleId]
    );

    return result.affectedRows;
}

// Function 7: Delete module
async function deleteModule(moduleId) {
    const [result] = await db.query(
        "DELETE FROM modules WHERE moduleId = ?",
        [moduleId]
    );

    return result.affectedRows;
}

// Export all seven functions
module.exports = {
    getAllModules,
    getModuleById,
    getModulesByCourse,
    createModule,
    updateModule,
    updateModuleStatus,
    deleteModule
};