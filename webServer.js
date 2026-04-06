const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());

const blogs = [
  {
    id: 1,
    title: "Learn NodeJS",
    description: "Basic NodeJS tutorial"
  },
  {
    id: 2,
    title: "Learn React",
    description: "Basic React tutorial"
  }
];

app.get("/api/blogs", (req, res) => {
  res.json(blogs);
});

app.get("/api/blogs/:id", (req, res) => {
  const blog = blogs.find((b) => b.id === Number(req.params.id));
  res.json(blog);
});

app.listen(8080, () => {
  console.log("Server running on port 8080");
});