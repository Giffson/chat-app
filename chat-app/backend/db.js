const mongoose = require('mongoose')
const connectDB = async() => {
    await mongoose.connect("mongodb+srv://admin:admin123@chat-cluster.vy4hss5.mongodb.net/?appName=chatapp")
    console.log("MongoDB Connected")
}

module.exports = connectDB;