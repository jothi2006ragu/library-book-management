const express = require("express");
const router = express.Router();
const Book = require("../models/Book");

// Add a new book
router.post("/add", async (req,res)=>{
  try{
    const book = new Book(req.body);
    await book.save();
    res.status(201).json(book);
  }catch(err){
    res.status(400).json({error:err.message});
  }
});

// Get all books
router.get("/", async (req,res)=>{
  const books = await Book.find();
  res.json(books);
});

// Update copies
router.put("/copies/:id", async (req,res)=>{
  try{
    const book = await Book.findById(req.params.id);
    if(!book) return res.status(404).json({error:"Book not found"});
    if(book.availableCopies + req.body.count < 0)
      return res.status(400).json({error:"Negative stock not allowed"});
    book.availableCopies += req.body.count;
    await book.save();
    res.json(book);
  }catch(err){ res.status(400).json({error:err.message}) }
});

// Change category
router.put("/category/:id", async (req,res)=>{
  try{
    const book = await Book.findByIdAndUpdate(
      req.params.id,
      {category:req.body.category},
      {new:true}
    );
    if(!book) return res.status(404).json({error:"Book not found"});
    res.json(book);
  }catch(err){ res.status(400).json({error:err.message}) }
});

// Delete book if copies = 0
router.delete("/:id", async (req,res)=>{
  try{
    const book = await Book.findById(req.params.id);
    if(!book) return res.status(404).json({error:"Book not found"});
    if(book.availableCopies!==0) return res.status(400).json({error:"Cannot delete book with stock"});
    await Book.findByIdAndDelete(req.params.id);
    res.json({message:"Book deleted"});
  }catch(err){ res.status(400).json({error:err.message}) }
});

module.exports = router;