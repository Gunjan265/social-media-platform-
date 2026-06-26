const express = require("express");
const router = express.Router();

const { readData } = require("../utils/database");

const FILE = "./data/users.json";

router.get("/", async (req, res) => {
    const users = await readData(FILE);

    res.json(users.map(u => ({
        id: u.id,
        username: u.username,
        bio: u.bio
    })));
});

router.get("/:id", async (req, res) => {

    const users = await readData(FILE);

    res.json(users.find(u => u.id === req.params.id));
});

module.exports = router;