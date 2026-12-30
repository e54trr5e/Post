const mongoose = require('mongoose')
const express = require('express')

const app = express()

//MiddleWare - Security

app.use(express.json())


//Backend - DB COnnection

//1. Connect - LocalDB - mongodb:localhost:27017/DatabaseName

mongoose.connect('mongodb://localhost:27017/NovBatch2026')

.then(()=>console.log("MongobDB Connected"))

.catch((err)=>console.log(err))


//2.Schema - Blueprint of data
const UserSchema = new    mongoose.Schema({
                    //Key:value
                    name:String,
                    age:Number,
                    password:String
                })
  
                
//3.Collection-Model

const user = mongoose.model('user',UserSchema)

//API
app.get('/',(req,res)=>{
    res.send('Backend Runnning Live')
})


//Create POST REQ - 
app.post('/addUser', async (req, res) => {
    try {
        // Get data from request body
        const { name, age, password } = req.body;

        // Create new user
        const newUser = new user({
            name: name,
            age: age,
            password: password
        });

        // Save user in MongoDB
        await newUser.save();

        // Send response
        res.status(201).json({
            message: "User Added Successfully",
            data: newUser
        });

    } catch (error) {
        res.status(500).json({
            message: "Error Adding User",
            error: error.message
        });
    }
});

//step4
app.listen(5000,()=>{
    console.log('Backend Runnning at http://localhost:5000')
})