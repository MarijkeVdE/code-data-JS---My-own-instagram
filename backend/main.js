const express = require('express');
const app = express();
const port = 3000;

const posts = [
    { id: 1, title: "First Post", content: "This is the first post" },
    { id: 2, title: "Second Post", content: "This is the second post" },
    { id: 3, title: "Third Post", content: "This is the third post" },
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