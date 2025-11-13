const express = require("express");
const mysql = require("mysql2");
const bodyParser = require("body-parser");
const path = require("path");

const app = express();
const port = 7000;

const db = mysql.createConnection({
    host:"localhost",
    user:"root",
    password:"root",
    database:"eventsdb"
});

db.connect(err => {
    if(err) throw err;
    console.log("Conncted to MySQL Successfully!");
});

// Middleware
app.use(bodyParser.urlencoded({extended:true}));
app.use(express.static(path.join(__dirname,"public")));
app.set("view engine","ejs");
app.set("views",path.join(__dirname,"views"));

app.get("/",(req,res)=>{
    res.render('register');
});

app.get("/register",(req,res)=>{
    res.render('register');
});

app.post("/register",(req,res)=>{
    const { name, email, password, mobile, event_name} = req.body;

    const sql = "INSERT INTO register (name,email,password,mobile,event_name) VALUES (?,?,?,?,?)";
    db.query(sql,[name,email,password,mobile, event_name], (err) => {
        if(err) {
        console.error(err);
        res.send("Error saving data.");
        } else {
            res.send(`<script> alert('Registration Successfull!'); window.location.href="/participants";</script>`);
        }
    });
});

app.get("/participants",(req,res)=>{
    const sql = "SELECT * FROM register";
    db.query(sql,(err,results) => {
        if (err) throw err;
        res.render("participants",{participants: results});
    });
});

app.get("/participants/:event",(req,res)=>{
    const eventName = req.params.event;
    const sql = "SELECT * FROM register WHERE event_name = ?";
    db.query(sql, [eventName], (err,results) => {
        if (err) throw err;
        res.render("participants",{participants: results});
    });
});


app.listen(port,() => {
    console.log(`Server runnning at http://localhost:${port}`);
});
