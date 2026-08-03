// products.js
// This code runs on the products page.
// It shows the books six per page and builds the pagination buttons.
// It can also filter the books by category.

// How many books to show on each page.
var BOOKS_PER_PAGE = 6;

// Which page we are currently looking at (starts at page 1).
var currentPage = 1;

// The list of books we are currently showing (may be filtered).
var filteredBooks = books;

// Fill the category dropdown with the categories from the books list.
function buildCategoryFilter() {
  var select = document.getElementById("category-filter");
  var categories = [];

  for (var i = 0; i < books.length; i++) {
    if (categories.indexOf(books[i].category) === -1) {
      categories.push(books[i].category);
    }
  }

  // Sort the categories so they appear in alphabetical order.
  categories.sort();

  for (var j = 0; j < categories.length; j++) {
    var option = document.createElement("option");
    option.value = categories[j];
    option.textContent = categories[j];
    select.appendChild(option);
  }
}

// Filter the books by the chosen category, then show page 1 again.
function applyFilter(category) {
  if (category === "all") {
    filteredBooks = books;
  } else {
    filteredBooks = [];
    for (var i = 0; i < books.length; i++) {
      if (books[i].category === category) {
        filteredBooks.push(books[i]);
      }
    }
  }

  currentPage = 1;
  showPage(currentPage);
}

// Show one page of books on the screen.
function showPage(pageNumber) {
  currentPage = pageNumber;

  var grid = document.getElementById("products-grid");

  // Work out which books belong on this page.
  var startIndex = (pageNumber - 1) * BOOKS_PER_PAGE;
  var endIndex = startIndex + BOOKS_PER_PAGE;

  var html = "";
  for (var i = startIndex; i < endIndex; i++) {
    if (i < filteredBooks.length) {
      html = html + bookCardHTML(filteredBooks[i]);
    }
  }
  grid.innerHTML = html;

  // Update the little "showing X books" message.
  document.getElementById("result-count").textContent =
    "Showing " + filteredBooks.length + " books";

  // Rebuild the page buttons so the active page is highlighted.
  buildPagination();

  // Jump back to the top of the list when the page changes.
  window.scrollTo(0, 0);
}

// Build the numbered pagination buttons under the grid.
function buildPagination() {
  var pagination = document.getElementById("pagination");
  pagination.innerHTML = "";

  // Work out how many pages we need in total.
  var totalPages = Math.ceil(filteredBooks.length / BOOKS_PER_PAGE);

  // If everything fits on one page we do not need any buttons.
  if (totalPages <= 1) {
    return;
  }

  // "Previous" button.
  var prevButton = document.createElement("button");
  prevButton.textContent = "Previous";
  prevButton.disabled = (currentPage === 1);
  prevButton.addEventListener("click", function () {
    showPage(currentPage - 1);
  });
  pagination.appendChild(prevButton);

  // A button for each page number.
  for (var page = 1; page <= totalPages; page++) {
    var pageButton = document.createElement("button");
    pageButton.textContent = page;

    if (page === currentPage) {
      pageButton.classList.add("active");
    }

    // I use a small trick here: I save the page number on the button so the
    // click knows which page to open.
    pageButton.setAttribute("data-page", page);
    pageButton.addEventListener("click", function () {
      var chosenPage = Number(this.getAttribute("data-page"));
      showPage(chosenPage);
    });

    pagination.appendChild(pageButton);
  }

  // "Next" button.
  var nextButton = document.createElement("button");
  nextButton.textContent = "Next";
  nextButton.disabled = (currentPage === totalPages);
  nextButton.addEventListener("click", function () {
    showPage(currentPage + 1);
  });
  pagination.appendChild(nextButton);
}

// ---------- Set the page up when it loads ----------

buildCategoryFilter();

// When the dropdown changes, filter the books.
document.getElementById("category-filter").addEventListener("change", function () {
  applyFilter(this.value);
});

// If the page was opened from a category link on the home page, for example
// products.html?category=Fiction, start with that category already chosen.
var startCategory = getQueryParameter("category");
if (startCategory !== null) {
  document.getElementById("category-filter").value = startCategory;
  applyFilter(startCategory);
} else {
  showPage(1);
}
