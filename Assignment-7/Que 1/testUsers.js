const db = require("./db");

const {
    createUser,
    getUserById,
    deleteUser
} = require("./userFunctions");

async function main() {
    try {
        // Create a temporary user for testing deletion
        const email = `delete-test-${Date.now()}@example.com`;

        const testUserId = await createUser(
            "Test User",
            email,
            "test123",
            "9999999999",
            "Student",
            "user"
        );

        if (testUserId === null) {
            console.log("Could not create test user.");
            return;
        }

        console.log("Created Test User ID:", testUserId);

        // Function 7: Delete the temporary user
        const affectedRows = await deleteUser(testUserId);

        console.log("Affected Rows:", affectedRows);

        // Verify deletion
        const user = await getUserById(testUserId);

        console.log("User After Deletion:", user);

    } catch (error) {
        console.error("Error:", error.message);

    } finally {
        await db.end();
    }
}

main();