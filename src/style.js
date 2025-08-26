// script.js

// Simulated async fetch (replace with real API later)
async function fetchBooks() {
  return new Promise(resolve => {
    setTimeout(() => {
      resolve({
        newReleases: [
          { title: "The Midnight Library", author: "Matt Haig", price: "$12.99", cover: "https://covers.openlibrary.org/b/id/10958309-L.jpg" },
          { title: "Fourth Wing", author: "Rebecca Yarros", price: "$15.50", cover: "https://covers.openlibrary.org/b/id/12806109-L.jpg" },
          { title: "Happy Place", author: "Emily Henry", price: "$10.99", cover: "https://covers.openlibrary.org/b/id/14063116-L.jpg" },
          { title: "Hell Bent", author: "Leigh Bardugo", price: "$14.20", cover: "https://covers.openlibrary.org/b/id/13725867-L.jpg" }
        ],
        popular: [
          { title: "It Ends With Us", author: "Colleen Hoover", price: "$11.40", cover: "https://covers.openlibrary.org/b/id/12412829-L.jpg" },
          { title: "A Court of Thorns and Roses", author: "Sarah J. Maas", price: "$16.00", cover: "https://covers.openlibrary.org/b/id/12970907-L.jpg" },
          { title: "The Song of Achilles", author: "Madeline Miller", price: "$13.99", cover: "https://covers.openlibrary.org/b/id/12414902-L.jpg" },
          { title: "Verity", author: "Colleen Hoover", price: "$12.00", cover: "https://covers.openlibrary.org/b/id/12872217-L.jpg" }
        ],
        topRated: [
          { title: "The Book Thief", author: "Markus Zusak", price: "$14.99", cover: "https://covers.openlibrary.org/b/id/240726-L.jpg" },
          { title: "The Hobbit", author: "J.R.R. Tolkien", price: "$18.50", cover: "https://covers.openlibrary.org/b/id/6979861-L.jpg" },
          { title: "1984", author: "George Orwell", price: "$9.50", cover: "https://covers.openlibrary.org/b/id/7222246-L.jpg" },
          { title: "Pride and Prejudice", author: "Jane Austen", price: "$8.99", cover: "https://covers.openlibrary.org/b/id/8091016-L.jpg" }
        ]
      });
    }, 800);
  });
}

// Render books
function renderBooks(sectionId, books) {
  const container = document.getElementById(sectionId);
  container.innerHTML = books.map(book => `
    <div class="bg-white rounded-2xl shadow hover:shadow-lg transition p-4 flex flex-col">
      <img src="${book.cover}" alt="${book.title}" class="w-full h-60 object-cover rounded-lg mb-4">
      <h4 class="font-semibold text-lg">${book.title}</h4>
      <p class="text-sm text-gray-600 mb-1">by ${book.author}</p>
      <p class="text-pink-600 font-bold mb-3">${book.price}</p>
      <button class="mt-auto bg-pink-500 text-white py-2 px-4 rounded-lg hover:bg-pink-600 transition">
        View Detail
      </button>
    </div>
  `).join('');
}

// Init
async function init() {
  const data = await fetchBooks();
  renderBooks("newReleases", data.newReleases);
  renderBooks("popularBooks", data.popular);
  renderBooks("topRated", data.topRated);
}
init();

// Search filter
document.getElementById("searchInput").addEventListener("input", e => {
  const query = e.target.value.toLowerCase();
  document.querySelectorAll("main section div > div").forEach(card => {
    card.style.display = card.textContent.toLowerCase().includes(query) ? "block" : "none";
  });
});
