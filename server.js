const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static("public"));

app.use("/auth", require("./routes/auth"));
app.use("/posts", require("./routes/posts"));
app.use("/comments", require("./routes/comments"));
app.use("/follow", require("./routes/follow"));
app.use("/users", require("./routes/users"));

app.listen(3000, () => {
    console.log("Server running on http://localhost:3000");
});