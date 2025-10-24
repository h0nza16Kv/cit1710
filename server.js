const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();
app.use(express.json());
app.use(cors());

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("✅ Connected to MongoDB"))
  .catch(err => console.error(err));

const Post = mongoose.model("Post", {
  title: String,
  content: String,
  date: { type: Date, default: Date.now }
});

app.get("/api/posts", async (_, res) => res.json(await Post.find().sort({ date: -1 })));
app.post("/api/posts", async (req, res) => res.json(await new Post(req.body).save()));

app.listen(5000, () => console.log("🚀 Backend běží na portu 5000"));
