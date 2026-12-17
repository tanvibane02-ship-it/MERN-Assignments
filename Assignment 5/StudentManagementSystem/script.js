const students = [
    {
        id: 1,
        name: "Rahul Patil",
        email: "rahul@gmail.com",
        course: "MERN Stack",
        marks: 85,
        city: "Pune",
        isActive: true
    },
    {
        id: 2,
        name: "Priya Sharma",
        email: "priya@gmail.com",
        course: "Java",
        marks: 92,
        city: "Mumbai",
        isActive: true
    },
    {
        id: 3,
        name: "Amit Deshmukh",
        email: "amit@gmail.com",
        course: "Python",
        marks: 68,
        city: "Pune",
        isActive: false
    },
    {
        id: 4,
        name: "Sneha Joshi",
        email: "sneha@gmail.com",
        course: "MERN Stack",
        marks: 75,
        city: "Nashik",
        isActive: true
    },
    {
        id: 5,
        name: "Rohan Shinde",
        email: "rohan@gmail.com",
        course: "Java",
        marks: 55,
        city: "Mumbai",
        isActive: true
    },
    {
        id: 6,
        name: "Neha Pawar",
        email: "neha@gmail.com",
        course: "Python",
        marks: 88,
        city: "Pune",
        isActive: true
    }
];
console.log("All Student Records:");

console.log(students);

console.log("Student Name, Email and Course:");

const studentDetails = students.map(function(student) {
    return {
        name: student.name,
        email: student.email,
        course: student.course
    };
});

console.log(studentDetails);

console.log("Students Enrolled in MERN Stack:");

const mernStudents = students.filter(function(student) {
    return student.course === "MERN Stack";
});

console.log(mernStudents);

console.log("Students Scoring More Than 75 Marks:");

const highScorers = students.filter(function(student) {
    return student.marks > 75;
});

console.log(highScorers);

console.log("Student Whose ID is 3:");

const foundStudent = students.find(function(student) {
    return student.id === 3;
});

console.log(foundStudent);

console.log("Students Sorted by Marks (Descending):");

const sortedStudents = [...students].sort(function(a, b) {
    return b.marks - a.marks;
});

console.log(sortedStudents);

console.log("Student Names in Uppercase:");

const upperCaseNames = students.map(function(student) {
    return student.name.toUpperCase();
});

console.log(upperCaseNames);
