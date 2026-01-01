const express = require("express");
const router = express.Router();
const { findUser } = require("../services/user.service");

router.post("/login", (req, res) => {
    const { username, password } = req.body;
    const user = findUser(username, password);
    if (user) return res.json({ success: true, user: { id: user.id, name: user.name, type: user.type } });
    res.status(401).json({ success: false, message: "Invalid credentials." });
});

module.exports = router;