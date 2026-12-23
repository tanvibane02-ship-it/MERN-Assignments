const db = require("../Que 1/db");

const {
    getAllModules,
    getModuleById,
    getModulesByCourse,
    createModule,
    updateModule,
    updateModuleStatus,
    deleteModule
} = require("./moduleFunctions");

async function main() {
    try {
        // Create a course first because modules need a valid courseId
        const [courseResult] = await db.query(
            `INSERT INTO courses
             (courseName, description, startDate, endDate, totalPlannedHours)
             VALUES (?, ?, ?, ?, ?)`,
            [
                "Python Programming",
                "Introduction to Python",
                "2026-12-24",
                "2027-02-24",
                60
            ]
        );

        const courseId = courseResult.insertId;
        console.log("Created Course ID:", courseId);

        // Function 4: Create module
        const moduleId = await createModule(
            courseId,
            "Python Basics",
            "Introduction to Python fundamentals",
            10
        );

        console.log("Created Module ID:", moduleId);

        // Function 1: Get all modules
        console.log("All Modules:", await getAllModules());

        // Function 2: Get module by ID
        console.log("Module by ID:", await getModuleById(moduleId));

        // Function 3: Get modules by course
        console.log(
            "Modules by Course:",
            await getModulesByCourse(courseId)
        );

        // Function 5: Update module
        const updatedRows = await updateModule(
            moduleId,
            "Advanced Python Basics",
            "Updated Python fundamentals",
            15
        );

        console.log("Updated Rows:", updatedRows);

        // Function 6: Update module status
        const statusRows = await updateModuleStatus(
            moduleId,
            "inactive"
        );

        console.log("Status Updated Rows:", statusRows);

        // Function 7: Delete module
        const deletedRows = await deleteModule(moduleId);

        console.log("Deleted Rows:", deletedRows);

        // Verify deletion
        console.log(
            "Module After Deletion:",
            await getModuleById(moduleId)
        );

        // Delete the temporary course after deleting its module
        await db.query(
            "DELETE FROM courses WHERE courseId = ?",
            [courseId]
        );

    } catch (error) {
        console.error("Error:", error.message);
    } finally {
        await db.end();
    }
}

main();