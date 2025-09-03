import express from "express";
import cors from "cors";
import fetch from "node-fetch";

const app = express();

app.use(cors());

app.get("/", (req, res) => {
  res.send("Working");
});

app.get("/posts", async (req, res) => {
  try {
    const posts = await fetch("http://localhost:6000/posts");
    const data = await posts.json();
    res.send(data);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch posts" });
  }
});

app.listen(3000, () => {
  console.log(`Server on : http://localhost:3000`);
});
