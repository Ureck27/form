const express = require('express')
const cors =require('cors')
const users = require("./database/db")
const app = express()
const port = 5000
app.use(cors())
app.use(express.json())

app.listen(port , ()=>{
    console.log(`server running on http://localhost:${port}`)
})

console.log(users)