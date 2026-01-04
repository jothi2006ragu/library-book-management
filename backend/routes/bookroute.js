const express = require("express");
const router = express.Router();
const Book = require("../models/Book");

// Create book
router.post("/add", async (req, res) => {
  try {
    const book = new Book(req.body);
    await book.save();
    res.status(201).json({ message: "Book added successfully", book });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Read all books
router.get("/", async (req, res) => {
  try {
    const books = await Book.find();
    res.json(books);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Read books by category
router.get("/category/:category", async (req, res) => {
  try {
    const books = await Book.find({ category: req.params.category });
    res.json(books);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Read books after a year
router.get("/after/:year", async (req, res) => {
  try {
    const books = await Book.find({ publishedYear: { $gt: req.params.year } });
    res.json(books);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Update copies
router.patch("/copies/:id", async (req, res) => {
  try {
    const book = await Book.findById(req.params.id);
    if (!book) return res.status(404).json({ error: "Book not found" });

    let newCopies = book.availableCopies + req.body.change;
    if (newCopies < 0) return res.status(400).json({ error: "Negative stock not allowed" });

    book.availableCopies = newCopies;
    await book.save();
    res.json({ message: "Copies updated", book });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Update category
router.patch("/category/:id", async (req, res) => {
  try {
    const book = await Book.findByIdAndUpdate(req.params.id, { category: req.body.category }, { new: true });
    if (!book) return res.status(404).json({ error: "Book not found" });
    res.json({ message: "Category updated", book });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Delete book if copies = 0
router.delete("/:id", async (req, res) => {
  try {
    const book = await Book.findById(req.params.id);
    if (!book) return res.status(404).json({ error: "Book not found" });

    if (book.availableCopies > 0) return res.status(400).json({ error: "Cannot delete, copies > 0" });

    await book.remove();
    res.json({ message: "Book deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;