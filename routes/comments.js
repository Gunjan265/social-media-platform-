const express = require("express");
const router = express.Router();

const { readData, writeData } = require("../utils/database");
const { v4: uuidv4 } = require("uuid");

const FILE = "./data/comments.json";

// ADD COMMENT
router.post("/", async (req, res) => {

    const { postId, userId, comment } = req.body;

    const comments = await readData(FILE);

    comments.push({
        id: uuidv4(),
        postId,
        userId,
        comment,
        createdAt: new Date()
    });

    await writeData(FILE, comments);

    res.json({ message: "Comment added" });
});

// GET COMMENTS
router.get("/:postId", async (req, res) => {

    const comments = await readData(FILE);

    res.json(comments.filter(c => c.postId === req.params.postId));
});

module.exports = router;