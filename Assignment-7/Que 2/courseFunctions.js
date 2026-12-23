const db = require("../Que 1/db");

// Function 1: Get all courses
async function getAllCourses() {
    const [rows] = await db.query("SELECT * FROM courses");
    return rows;
}

// Function 2: Get course by ID
async function getCourseById(courseId) {
    const [rows] = await db.query(
        "SELECT * FROM courses WHERE courseId = ?",
        [courseId]
    );

    return rows.length > 0 ? rows[0] : null;
}

// Function 3: Create a course
async function createCourse(
    courseName,
    description,
    startDate,
    endDate,
    totalPlannedHours
) {
    const [result] = await db.query(
        `INSERT INTO courses
         (courseName, description, startDate, endDate, totalPlannedHours)
         VALUES (?, ?, ?, ?, ?)`,
        [courseName, description, startDate, endDate, totalPlannedHours]
    );

    return result.insertId;
}

// Function 4: Update a course
async function updateCourse(
    courseId,
    courseName,
    description,
    startDate,
    endDate,
    totalPlannedHours
) {
    const [result] = await db.query(
        `UPDATE courses
         SET courseName = ?, description = ?, startDate = ?,
             endDate = ?, totalPlannedHours = ?
         WHERE courseId = ?`,
        [
            courseName,
            description,
            startDate,
            endDate,
            totalPlannedHours,
            courseId
        ]
    );

    return result.affectedRows;
}

// Function 5: Update course status
async function updateCourseStatus(courseId, status) {
    const [result] = await db.query(
        "UPDATE courses SET status = ? WHERE courseId = ?",
        [status, courseId]
    );

    return result.affectedRows;
}

// Function 6: Delete course
async function deleteCourse(courseId) {
    const [result] = await db.query(
        "DELETE FROM courses WHERE courseId = ?",
        [courseId]
    );

    return result.affectedRows;
}

// Function 7: Get courses by status
async function getCoursesByStatus(status) {
    const [rows] = await db.query(
        "SELECT * FROM courses WHERE status = ?",
        [status]
    );

    return rows;
}

// Export all functions
module.exports = {
    getAllCourses,
    getCourseById,
    createCourse,
    updateCourse,
    updateCourseStatus,
    deleteCourse,
    getCoursesByStatus
};