const express = require("express");
const path = require("path");
const { v4: uuidv4 } = require("uuid");
const methodOverride = require("method-override");

const app = express();

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(methodOverride("_method"));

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

// Get Edit form
app.get("/posts/:id/edit", (req, res) => {
  let { id } = req.params;
  let editPost = posts.find((p) => p.id === id);
  res.render("edit.ejs", { editPost });
});

// Update post
app.patch("/posts/:id", (req, res) => {
  let { id } = req.params;
  let { content } = req.body;
  let post = posts.find((p) => p.id === id);

  if (post) {
    post.content = content;
  }

  res.redirect("/posts");
});

// Delete post
app.delete("/posts/:id", (req, res) => {
  let { id } = req.params;
  posts = posts.filter((p) => p.id !== id);
  res.redirect("/posts");
});

// //Edit Post
// app.get("/posts/:id", (req, res) => {
//   let { id } = req.params;
//   let editPost = posts.find((p) => p.id === id);
//   res.render("edit.ejs", { editPost });
// });

// app.post("/posts/edit/:id", (req, res) => {
//   let { id } = req.params;
//   let { content } = req.body;
//   let post = posts.find((p) => id === p.id);
//   if (post) {
//     post.content = content;
//   }
//   res.redirect("/posts");
// });

// //Delete Post
// app.get("/posts/del/:id", (req, res) => {
//   let { id } = req.params;
//   posts = posts.filter((p) => p.id !== id);
//   res.redirect("/posts");
// });
