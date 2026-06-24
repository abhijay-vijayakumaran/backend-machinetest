const mongoose = require('mongoose')

const jobSchema =new mongoose.Schema({
    userId: Number,
    jobTitle: String,
    companyName: String,
    location: String,
    salary: Number,
    jobType: String,
    description: String,
})

const Jportal=mongoose.model('Jportal',jobSchema)
module.exports=Jportal