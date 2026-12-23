const db = require("../Que 1/db");

const {
    getAllCourses,
    getCourseById,
    createCourse,
    updateCourse,
    updateCourseStatus,
    deleteCourse,
    getCoursesByStatus
} = require("./courseFunctions");

async function main() {
    try {
        // Function 3: Create a course
        const courseId = await createCourse(
            "Python Programming",
            "Introduction to Python",
            "2026-12-24",
            "2027-02-24",
            60
        );

        console.log("Created Course ID:", courseId);

        // Function 1: Get all courses
        console.log("All Courses:", await getAllCourses());

        // Function 2: Get course by ID
        console.log("Course by ID:", await getCourseById(courseId));

        // Function 4: Update course
        const updatedRows = await updateCourse(
            courseId,
            "Advanced Python Programming",
            "Python programming with practical examples",
            "2026-12-24",
            "2027-03-24",
            80
        );

        console.log("Updated Rows:", updatedRows);

        // Function 5: Update course status
        const statusRows = await updateCourseStatus(
            courseId,
            "inactive"
        );

        console.log("Status Updated Rows:", statusRows);

        // Function 7: Get courses by status
        console.log(
            "Inactive Courses:",
            await getCoursesByStatus("inactive")
        );

        // Function 6: Delete course
        const deletedRows = await deleteCourse(courseId);

        console.log("Deleted Rows:", deletedRows);

        // Verify deletion
        console.log(
            "Course After Deletion:",
            await getCourseById(courseId)
        );

    } catch (error) {
        console.error("Error:", error.message);
    } finally {
        await db.end();
    }
}

main();
