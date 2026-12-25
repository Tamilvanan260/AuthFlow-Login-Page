const express = require("express");
const cors = require("cors");
const app = express()

app.use(cors())

const useremail= "demo123@gmail.com"
const password = 123456789


app.use(express.json());


app.post("/login",function(req,res){


    if(req.body.useremail ===useremail && Number(req.body.password) === password){
        res.send(true)
    }else{
        res.send(false)
    }
})


app.listen(5002,function(){
    console.log("Server Start.......")
})