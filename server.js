const express = require("express");
const fs = require("fs");
const cors = require("cors");
const app = express();

app.use(express.json());
app.use(cors());

const DATA_FILE = "./data/posts.json";

// Helper: Read posts
function getPosts() {
  try {
    const data = fs.readFileSync(DATA_FILE, "utf8");
    return JSON.parse(data || "[]");
  } catch (error) {
    console.error("Error reading posts.json:", error);
    return [];
  }
}

// Helper: Save posts
function savePosts(posts) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(posts, null, 2));
}

// ✅ Task 1: Create a new post
app.post("/api/posts", (req, res) => {
  const { content, author, tags } = req.body;

  if (!content || !author) {
    return res.status(400).json({ error: "Content and author are required" });
  }

  if (content.length < 1 || content.length > 280) {
    return res.status(400).json({ error: "Content must be between 1-280 characters" });
  }

  if (tags && (!Array.isArray(tags) || tags.length > 5)) {
    return res.status(400).json({ error: "Tags must be an array with a maximum of 5 elements" });
  }

  const posts = getPosts();

  const newPost = {
    postId: `POST-${Date.now()}`,
    content,
    author,
    tags: tags || [],
    createdAt: new Date().toISOString(),
    likes: 0,
    status: "published"
  };

  posts.push(newPost);
  savePosts(posts);

  res.status(201).json(newPost);
});

// ✅ Task 2: Get all posts (sorted by date)
app.get("/api/posts", (req, res) => {
  try {
    let posts = getPosts();
    posts.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    res.json(posts);
  } catch (err) {
    res.status(500).json({ error: "Failed to load posts" });
  }
});

// Root route
app.get("/", (req, res) => {
  res.send("✅ SocialConnect API is running successfully!");
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`✅ Server running on port ${PORT}`));
