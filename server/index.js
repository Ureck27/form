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

app.get("/api/users/:id", (req, res) => {
  const user = users.find(u => u.id === req.params.id);
  if (!user) return res.status(404).json({ message: "User not found" });
  res.json(user);
});



app.post("/api/register",(req,res)=>{
    const {first_name , last_name , birthday , email , password} = req.body
    
    if (!first_name || !email || !password || !birthday || !last_name) {
    return res.status(400).json({ message: "All fields are required" });
     }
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


app.put("/api/users/:id", (req, res) => {
  const { first_name, last_name, birthday, email } = req.body;
  const user = users.find(u => u.id === req.params.id);

  if (!user) return res.status(404).json({ message: "User not found" });

  user.first_name = first_name ?? user.first_name;
  user.last_name = last_name ?? user.last_name;
  user.birthday = birthday ?? user.birthday;
  user.email = email ?? user.email;

  res.json({ message: "User updated", user });
});


app.delete("/api/users/:id", (req, res) => {
  const before = users.length;
  users = users.filter(u => u.id !== req.params.id);

  if (users.length === before) {
    return res.status(404).json({ message: "User not found" });
  }

  res.json({ message: "User deleted" });
});
