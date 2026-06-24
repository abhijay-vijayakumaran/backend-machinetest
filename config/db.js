const mongoose=require('mongoose')

mongoose.connect(process.env.connectionString).then(()=>{
    console.log("Mongodb is connected")
}).catch((err)=>{
    console.log("Error while connecting"+err)
})