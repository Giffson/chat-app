const mongoose = require("mongoose")
const MessageSChema = new mongoose.Schema({
    senderId: String,
    receiverId: String,
    message: String,
    time: {
        type: Date,
        default: Date.now
    }
})

module.exports = mongoose.model("Message", MessageSChema)