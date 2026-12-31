const express = require("express")
const app = express()

app.set("view engine", "ejs")

app.get("/",(req, res)=>{
    res.render("home")
})
app.get("/about",(req, res)=>{
    res.render("about")
})
app.get("/dashboard",(req, res)=>{
     
    const student = {
        name: "harsh",
        age: "23",
        role:"Software Developer"
    }

     res.render("dashboard",{
       student: student
     })
})

app.listen(3000,()=>{
    console.log("3000");
    
})