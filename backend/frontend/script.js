const apiUrl = "http://localhost:5000/books";

// Fetch all books
function getBooks() {
  fetch(apiUrl)
    .then(res => res.json())
    .then(data => {
      const list = document.getElementById("bookList");
      list.innerHTML = "";
      data.forEach(book => {
        const li = document.createElement("li");
        li.textContent = `${book.title} - ${book.author}`;
        list.appendChild(li);
      });
    });
}

// Add book
function addBook() {
  const title = document.getElementById("title").value;
  const author = document.getElementById("author").value;
  const category = document.getElementById("category").value;

  fetch(apiUrl, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ title, author, category })
  })
  .then(() => {
    getBooks();
  });
}

// Load books on page load
getBooks();
