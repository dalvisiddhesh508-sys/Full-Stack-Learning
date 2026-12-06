const express = require("express")
const server = express();


server.get("/health",(req,res) =>{
  res.send(
      "server is OK !"
  )  
})

server.get("/user",(req,res)=>{
  res.send(
    {
      name:"siddhesh ",
      city:'mumbai'
    }
  )
})


server.listen(5000,()=>{
  console.log("server is running")
})