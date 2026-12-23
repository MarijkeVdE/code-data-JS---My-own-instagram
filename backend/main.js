const express = require('express');
const app = express();
const cors = require ("cors");

const port = 3000;

app.use(cors());

const posts = [
    { id: 1, title: "First Post", body: "This is the first post" },
    { id: 2, title: "Second Post", body: "This is the second post" },
    { id: 3, title: "Third Post", body: "This is the third post" },
];

app.get("/posts", (req, res) => {
    res.send(posts);
});

app.get("/", (req, res) => {
    res.send("Hello World");
})

app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
})