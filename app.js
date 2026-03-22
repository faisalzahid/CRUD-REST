const express = require("express");
const path = require("path");
const { v4: uuidv4 } = require("uuid");

const app = express();

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

app.listen("8080", () => {
  console.log("server is working by Faisal at port 8080");
});

let posts = [
  {
    id: uuidv4(),
    username: "faisal",
    content: "Post Created by Faisal",
  },
  { id: uuidv4(), username: "Azlan", content: "Post Created by Azlan" },
];

app.get("/posts/new", (req, res) => {
  res.render("new.ejs");
});

app.post("/posts/new", (req, res) => {
  let { username, content } = req.body;
  let id = uuidv4();
  posts.push({ id, username, content });
  res.redirect("/posts");

  //   posts.push(newid, content);
});

app.get("/posts", (req, res) => {
  res.render("home.ejs", { posts });
});
