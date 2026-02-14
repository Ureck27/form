const express = require('express')
const cors =require('cors')
const users = require("./database/db")
const app = express()

app.use(cors())
app.use(express.json())

app.listen(5000 , ()=>{
    console.log(`server running on http://localhost:5000`)
})

app.get("/api/users", (req, res) => {
  res.json(users);
});

app.post("/api/register",(req,res)=>{
    const {first_name , last_name , birthday , email , password} = req.body

    const newUser ={
        id : Date.now(),
        first_name ,
        last_name ,
        birthday ,
        email ,
        password
    };

    users.push(newUser)
    res.json({message:"user registered successfully " , user:newUser})
});


// test to make shor front ed and backend are conected 
app.get("/api/ping", (req, res) => {
  res.json({ message: "pong from backend" });
});
