const express = require("express");
const morgan = require("morgan"); 
const app = express();
const port = 3000;

app.use(express.json());
app.use(morgan("dev"));


// app.use((req, res, next) => {
//     console.log(`${req.method} ${req.url}`);
//     next();
// });

let users = [
    { id: 1, name: "John", email: "john@example.com" },
    { id: 2, name: "fady", email: "fady@example.com" },
    { id: 3, name: "joo", email: "doe@example.com" },
    { id: 4, name: "girgis", email: "girgis@example.com" },
];

app.get("/", (req, res) => {
    res.send("Hello express");
});

app.post("/submit", (req, res) => {
    console.log(req.body);
    res.status(201).send("Data received");
});

app.get("/welcome", (req, res) => {
    res.send("Welcome to my server!");
});

app.get("/info", (req, res) => {
    res.send("This is first express app");
});

app.get("/users", (req, res) => {
    res.status(200).json(users);
});

app.listen(port, () => {
    console.log(`server is running on port ${port}`);
})