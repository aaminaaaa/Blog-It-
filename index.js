import express from "express";

const app = express();
const port = 3000;

let blogs = [];

app.use(express.urlencoded({ extended: true }));

app.use(express.json());
app.use(express.static("public"));

app.get("/", (req, res) => {
  res.render("index.ejs");
});

app.get("/createBlog", (req, res) => {
  res.render("partials/createBlog.ejs");
});

app.post("/submit", (req, res) => {
  const newBlog = {
    id: blogs.length + 1,
    Title: req.body.title,
    Description: req.body.subtitle,
    Content: req.body.writing,
  };
  blogs.push(newBlog);
  res.redirect("/");
});

app.get("/blogs", (req, res) => {
  res.render("partials/blogs.ejs", {
    blogs: blogs,
  });
});

app.get("/blogs/:id", (req, res) => {
  const blogId = parseInt(req.params.id);
  const blog = blogs.find((b) => b.id === blogId);
  if (!blog) {
    res.send("no such blog exists");
  } else {
    res.render("partials/viewBlog.ejs", {
      Title: blog.Title,
      Description: blog.Description,
      Content: blog.Content,
    });
  }
});

app.put("/edit/:id", (req, res) => {
  const blogId = parseInt(req.params.id);
  const blog = blogs.find((b) => b.id === blogId);
  if (!blog) {
    res.send("no such blog exists");
  } else {
    res.render("partials/editBlog.ejs", {
      Title: blog.Title,
      Description: blog.Description,
      Content: blog.Content,
    });
  }
});


app.listen(port, () => {
  console.log(`Listening on port ${port}`);
});
