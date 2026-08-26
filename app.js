const mysql = require('mysql2');
const express = require('express');

const bodyParser = require('body-parser');
const methodOverride = require('method-override');
const { v4: uuidv4 } = require('uuid');
const app = express();
console.log("file loaded");

const studentRoutes = require("./routes/student.js");
const path = require("path")
// creating the data in the database:-=
const { faker } = require('@faker-js/faker');

// only runs one:=-----------------------------------------------------------------------------------------------------------
let createRandomUser=()=> {
  return [
    //faker.number.int({min:1000,max:9999 }),
    faker.internet.username(),
    faker.internet.email(),
    faker.internet.password(),

    //random age generator:=
    faker.number.int({ min: 18, max: 30 }),

    // random course generator:=
    faker.helpers.arrayElement([
      "Java",
      "Web Development",
      "DBMS",
      "Operating System",
      "Cyber Security",
      "AI & ML"
    ])
  ];
}

// only runs one:=
// let data=[];
// for(let i=1;i<=100;i++){
//     data.push(createRandomUser());
// }

// let insertquery = "INSERT INTO students(id,name,email,password,age,course) VALUES ?";

// connection.query(q,[data],(err,result)=>{
//     if(err) throw err;

//     console.log("100 Fake Students Added!");
// });
//-----------------------------------------------------------------------------------------------------------------
//  const id = uuidv4();

// Middleware
app.use(bodyParser.urlencoded({ extended: true }));
//app.use(express.static('public'));
app.use(methodOverride('_method'));

app.use(express.static(path.join(__dirname,"public")));
//app.use("/public", express.static(path.join(__dirname,"public")));

app.set('view engine', 'ejs');
app.set("views",path.join(__dirname,"/views"));

//about button on home page






/*app.get("/",(req,res) => {
    res.render("/login");
});*/
//login page
app.get("/",(req,res) => {
    res.render("login");
});

//home page
app.get("/student",(req,res) =>{
    res.render("home");
});

app.get("/about",(req,res)=>{
    res.render("about");
});



// MySQL Connection
const connection= mysql.createConnection({
    host: '127.0.0.1',
    user: 'root',
    password: 'sh@1705#hhhh',
    database: 'studentmanagement'
});

connection.connect((err)=>{
    if(err){
        console.log("MySQL Connection Failed");
        console.log(err);
    }
    else{
        console.log("MySQL Connected Successfully");
    }
});

let data=[];
for(let i=1;i<=100;i++){
    data.push(createRandomUser());
}

let insertquery = "INSERT INTO students(name,email,password,age,course) VALUES ?";

connection.query(insertquery,[data],(err,result)=>{
    //if(err) throw err;
    if(err){
        console.log(err);
        return;
    }

    console.log("100 Fake Students Added!");
});

/*let data = [];

for(let i=1; i<=100; i++){

    data.push(createRandomUser());

}

let insertquery = `
INSERT INTO students(name,email,password,age,course)
VALUES ?
`;

connection.query(insertquery,[data],(err,result)=>{

    if(err){

        console.log(err);

    }
    else{

        console.log("100 Fake Students Added!");

    }

});*/


//to show list of all the students:--------------------------------------------------

app.get("/students",(req,res)=>{
    let q="select * from students";
    try{
        connection.query(q,(err,students)=>{
        if(err)throw err;
        res.render("show.ejs",{students})
        })
    }
    catch(err){

    console.log(err);

    }
})

//add student route

app.get("/addstudent",(req,res)=> {
    res.render("addStudent.ejs");
})

// form submit karne ke liye
app.post("/add",(req,res)=>{

    let {name,email,password,age,course} = req.body;

    let q = `
    INSERT INTO students(name,email,password,age,course)
    VALUES (?, ?, ?, ?, ?)
    `;

    try{

        connection.query(
            q,
            [name,email,password,age,course],
            (err,result)=>{

                if(err) throw err;

                console.log("Student Added!");

                res.redirect("/students");
            }
        );

    }
    catch(err){

        console.log(err);

        res.send("Error Adding Student");
    }
});



//get te edit form:-------------------------------------------------------------
app.get("/edit/:id",(req,res)=>{
    let{id}=req.params;
    let q=`select * from students where id='${id}'`;
     try{
        connection.query(q,(err,result)=>{
        if(err)throw err;
        let student=result[0];
        res.render("editstudent.ejs",{student})
        })
    }
    catch(err){
    console.log(err);

    }
})

//update
app.post('/edit/:id', (req, res) => {

    let { id } = req.params;

    let { name, email, age, course } = req.body;

    let q = `
        UPDATE students
        SET name=?, email=?, age=?, course=?
        WHERE id=?
    `;

    connection.query(
        q,
        [name, email, age, course, id],
        (err, result) => {

            if (err) throw err;

            res.redirect('/students');
        }
    );
});

//update the student:------------------------------------------------------------------------------------
/*app.post("/edit/:id",(req,res)=>{
    let{id}=req.params;
    let{password:newpass,name:studentname,email:newemail,age:newage,course:newcourse}=req.body;
    let q=`select * from students where id='${id}'`;
     try{
        connection.query(q,(err,result)=>{
        if(err)throw err;

        let student=result[0];

        if(newpass!=student.password){
        res.send("wrong password! you cant edit this!")
        }
        else{
            let q=`update students set name='${studentname}',email='${newemail}',age='${newage}',course='${newcourse}' where id='${id}'`;
            try{
                 connection.query(q,(err,result)=>{
                if(err)throw err;
                res.redirect("/students");
       
                })
            }

            catch(err){
                console.log(err);

            }
        }
       
        })
    }
    catch(err){
    console.log(err);
    }

})*/

//delete the student:-----
app.delete('/delete/:id',(req,res)=>{
    let {id}=req.params;
    let sql="delete from students where id=?";
    try{
        connection.query(sql,[id],(err,result)=>{
            if(err)throw err;

            res.redirect('/students');
        })

    }
    catch(err){
        console.log(err);
    }


})







app.post("/login", (req, res) => {

    console.log("BODY:", req.body);

    let email = req.body.email;
    let password = req.body.password;

    console.log("EMAIL:", email);
    console.log("PASSWORD:", password);

    let q = "SELECT * FROM students WHERE email=? AND password=?";

    connection.query(q, [email, password], (err, result) => {

        if (err) {
            console.log(err);
            return;
        }

        console.log("DB RESULT:", result);

        if (result.length > 0) {
            res.redirect("/student");
        } else {
            res.send("Invalid Email or Password");
        }

    });
});
    //index.html
    /*app.listen(5000,()=>{
    console.log("server is running!");
});*/

/*app.get("/",(req,res)=>{
    res.sendFile(path.join(__dirname,"public","html","index.html"))
});*/



//login

//add student route
/*app.post('/add', (req, res) => {

    let {name, email, course, age } = req.body;
    let password = faker.internet.password();
    let id= uuidv4();

    let sql = 'INSERT INTO students(id,name, email, course, age,password) VALUES (?)';
     try{
        connection.query(sql, [[id,name, email, course, age, password]], (err, result) => {
        if (err) throw err;

        res.redirect('/students');
        });
    }
    
    catch(err){
    console.log(err);

    }
   

});*/


app.listen(5000,()=>{
    console.log("server is running!");
});

/*app.get("/",(req,res)=>{
    res.sendFile(path.join(__dirname,"public","html","index.html"))
});*/