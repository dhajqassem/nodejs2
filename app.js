const express = require("express");
const mongoose = require("mongoose");
const bodyParser = require("body-parser");
const methodOverride = require("method-override");
const Post = require("./models/Post");

const app = express();
const PORT = 3000;

// View engine
app.set("view engine", "ejs");

// Middleware
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static("public"));
app.use(methodOverride("_method"));

// MongoDB connection
mongoose
  .connect("mongodb://127.0.0.1:27017/timelineDB")
  .then(() => console.log("MongoDB Connected"))
  .catch((err) => console.log(err));

// ROUTES

// Home page - list all posts
app.get("/", async (req, res) => {
  const posts = await Post.find().sort({ createdAt: -1 });
  res.render("index", { posts });
});

// Create post
app.post("/posts", async (req, res) => {
  try {
    await Post.create({ post: req.body.post });
    res.redirect("/");
  } catch (err) {
    res.send("Error: Post must be at least 25 characters.");
  }
});

// Show one post
app.get("/posts/:id", async (req, res) => {
  const post = await Post.findById(req.params.id);
  res.render("show", { post });
});

// Edit page
app.get("/posts/:id/edit", async (req, res) => {
  const post = await Post.findById(req.params.id);
  res.render("edit", { post });
});

// Update post
app.put("/posts/:id", async (req, res) => {
  try {
    await Post.findByIdAndUpdate(req.params.id, { post: req.body.post });
    res.redirect(`/posts/${req.params.id}`);
  } catch (err) {
    res.send("Error: Post must be at least 25 characters.");
  }
});

// Delete post
app.delete("/posts/:id", async (req, res) => {
  await Post.findByIdAndDelete(req.params.id);
  res.redirect("/");
});

// Start server
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
