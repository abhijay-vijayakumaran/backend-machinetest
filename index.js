
require('dotenv').config()

const express=require("express")
const router=require('./routes/jobRouter')
require('./config/db')

const server=express()

server.use(express.json())
server.use(router)


server.get('/',(req,res)=>{
    res.json({"message":"Connected Express"})
})


server.listen(process.env.PORT,()=>{
    console.log("Connected at port 4000");
    
})