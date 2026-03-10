const express = require("express")
const router = express.Router();

const User = require('../models/User')

//register user
router.post('/register', async(req, res) => {
    const { name, phone } = req.body;
    const user = new User({
        name,
        phone
    })
    await user.save();
    res.json(user);
})

router.post('addContact', async(req, res) => {
    const { userId, contactId } = req.body;
    const user = await User.findById(userId)
    user.contacts.push(contactId);
    await user.save();
    res.json(user);
})

module.export = router;