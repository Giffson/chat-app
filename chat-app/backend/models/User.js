const mongoose = require('mongoose')
const userSChema = new mongoose.Schema({
    name: String,
    phone: {
        type: String,
        unquie: true
    },
    contacts: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
    }]
})
module.exports = mongoose.model("User", userSChema)