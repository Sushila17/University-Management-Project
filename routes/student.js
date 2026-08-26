const express = require("express");
const router = express.Router();
const mysql = require("mysql2");

console.log("runnind student");

// ---------------- DB CONNECTION ----------------
const connection = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "sh@1705#hhhh",
    database: "studentmanagement"
});

// ---------------- CONNECT DB ----------------
connection.connect((err) => {
    if (err) {
        console.log("❌ MySQL Connection Failed");
        console.log(err);
    } else {
        console.log("✅ MySQL Connected Successfully");
    }
});


// ---------------- HOME (optional) ----------------
/*router.get("/", (req, res) => {
    res.redirect("/students");
});*/


// ---------------- SHOW ALL STUDENTS ----------------
router.get("/students", (req, res) => {
    let q = "SELECT * FROM students";

    connection.query(q, (err, students) => {
        if (err) {
            console.log(err);
            return;
        }

        res.render("show", { students });
    });
});


// ---------------- ADD STUDENT FORM ----------------
router.get("/add", (req, res) => {
    res.render("addstudent");
});


// ---------------- INSERT STUDENT ----------------
router.post("/add", (req, res) => {
    let { id, name, email, password, age, course } = req.body;

    let q = `
        INSERT INTO students (id, name, email, password, age, course)
        VALUES (?, ?, ?, ?, ?, ?)
    `;

    connection.query(q, [id, name, email, password, age, course], (err) => {
        if (err) {
            console.log(err);
            return;
        }

        res.redirect("/students");
    });
});


// ---------------- EDIT FORM ----------------
router.get("/students/:id/edit", (req, res) => {
    let { id } = req.params;

    let q = "SELECT * FROM students WHERE id=?";

    connection.query(q, [id], (err, result) => {
        if (err) {
            console.log(err);
            return;
        }

        res.render("editstudent", { student: result[0] });
    });
});




// ---------------- UPDATE STUDENT ----------------
router.patch("/students/:id/edit", (req, res) => {
    let { id } = req.params;
    let { name, email, course, age } = req.body;

    let q = `
        UPDATE students 
        SET name=?, email=?, course=?, age=? 
        WHERE id=?
    `;

    connection.query(q, [name, email, course, age, id], (err) => {
        if (err) {
            console.log(err);
            return;
        }

        res.redirect("/students");
    });
});


// ---------------- DELETE STUDENT ----------------
router.delete("/students/:id", (req, res) => {
    let { id } = req.params;

    let q = "DELETE FROM students WHERE id=?";

    connection.query(q, [id], (err) => {
        if (err) {
            console.log(err);
            return;
        }

        res.redirect("/students");
    });
});

router.get("/testadd",(req,res) =>{
    res.send("add working")
});


// ---------------- EXPORT ROUTER ----------------
module.exports = router;