const express = require("express");
const router = express.Router();

const { readData, writeData } = require("../utils/database");
const { v4: uuidv4 } = require("uuid");

const FILE = "./data/followers.json";

router.post("/", async (req, res) => {

    const { followerId, followingId } = req.body;

    const data = await readData(FILE);

    const exists = data.find(
        f => f.followerId === followerId && f.followingId === followingId
    );

    if (exists) {
        const updated = data.filter(
            f => !(f.followerId === followerId && f.followingId === followingId)
        );
        await writeData(FILE, updated);
        return res.json({ message: "Unfollowed" });
    }

    data.push({
        id: uuidv4(),
        followerId,
        followingId
    });

    await writeData(FILE, data);

    res.json({ message: "Followed" });
});

router.get("/followers/:id", async (req, res) => {

    const data = await readData(FILE);

    res.json({
        count: data.filter(f => f.followingId === req.params.id).length
    });
});

router.get("/following/:id", async (req, res) => {

    const data = await readData(FILE);

    res.json({
        count: data.filter(f => f.followerId === req.params.id).length
    });
});

module.exports = router;