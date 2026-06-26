const express = require("express");
const router = express.Router();

const { readData, writeData } = require("../utils/database");
const { v4: uuidv4 } = require("uuid");

const POSTS = "./data/posts.json";
const LIKES = "./data/likes.json";

// CREATE POST
router.post("/", async (req, res) => {

    const { userId, content } = req.body;

    const posts = await readData(POSTS);

    posts.push({
        id: uuidv4(),
        userId,
        content,
        createdAt: new Date()
    });

    await writeData(POSTS, posts);

    res.json({ message: "Post created" });
});

// GET POSTS
router.get("/", async (req, res) => {

    const posts = await readData(POSTS);
    const likes = await readData(LIKES);

    const updated = posts.map(p => ({
        ...p,
        likes: likes.filter(l => l.postId === p.id).length
    }));

    res.json(updated.reverse());
});

// LIKE / UNLIKE
router.post("/like", async (req, res) => {

    const { userId, postId } = req.body;

    const likes = await readData(LIKES);

    const exists = likes.find(
        l => l.userId === userId && l.postId === postId
    );

    if (exists) {
        const filtered = likes.filter(
            l => !(l.userId === userId && l.postId === postId)
        );
        await writeData(LIKES, filtered);
        return res.json({ message: "Unliked" });
    }

    likes.push({ id: uuidv4(), userId, postId });

    await writeData(LIKES, likes);

    res.json({ message: "Liked" });
});

module.exports = router;