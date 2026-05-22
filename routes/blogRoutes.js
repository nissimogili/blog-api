const express = require("express");

const {
  createBlog,
  getBlogs,
  updateBlog,
  deleteBlog,
} = require("../controllers/blogController");

const router = express.Router();

// Create Blog
router.post("/", createBlog);

// Get All Blogs
router.get("/", getBlogs);

// Update Blog
router.put("/:id", updateBlog);

module.exports = router;

// Delete Blog
router.delete("/:id", deleteBlog);