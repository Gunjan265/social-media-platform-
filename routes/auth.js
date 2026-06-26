const express = require("express");
const router = express.Router();

const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { v4: uuidv4 } = require("uuid");

const { readData, writeData } = require("../utils/database");

const FILE = "./data/users.json";
const SECRET = "secret123";

// REGISTER
router.post("/register", async (req, res) => {

    const { username, email, password } = req.body;

    const users = await readData(FILE);

    if (users.find(u => u.email === email)) {
        return res.json({ message: "User exists" });
    }

    const user = {
        id: uuidv4(),
        username,
        email,
        password: await bcrypt.hash(password, 10),
        bio: "",
        profilePic: ""
    };

    users.push(user);
    await writeData(FILE, users);

    res.json({ message: "Registered" });
});

// LOGIN
router.post("/login", async (req, res) => {

    const { email, password } = req.body;

    const users = await readData(FILE);

    const user = users.find(u => u.email === email);

    if (!user) return res.json({ message: "Invalid email" });

    const match = await bcrypt.compare(password, user.password);

    if (!match) return res.json({ message: "Invalid password" });

    const token = jwt.sign(
        { id: user.id, username: user.username },
        SECRET,
        { expiresIn: "1d" }
    );

    res.json({
        token,
        user
    });
});

module.exports = router;