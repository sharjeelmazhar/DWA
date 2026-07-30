// home.js
// This code only runs on the home page.
// It fills in the Featured Books, Best Sellers and Categories sections.

// Show all of the featured books inside the featured section.
function showFeaturedBooks() {
  var container = document.getElementById("featured-books");
  var html = "";

  for (var i = 0; i < books.length; i++) {
    if (books[i].featured === true) {
      html = html + bookCardHTML(books[i]);
    }
  }

  container.innerHTML = html;
}

// Show all of the best selling books inside the best sellers section.
function showBestSellers() {
  var container = document.getElementById("bestseller-books");
  var html = "";
  var shown = 0;

  for (var i = 0; i < books.length; i++) {
    // Only show best sellers, and stop after 4 so the row stays tidy.
    if (books[i].bestSeller === true && shown < 4) {
      html = html + bookCardHTML(books[i]);
      shown = shown + 1;
    }
  }

  container.innerHTML = html;
}

// Work out the list of categories and show a card for each one.
function showCategories() {
  var container = document.getElementById("category-list");
  var categories = [];

  // Go through the books and collect each category only once.
  for (var i = 0; i < books.length; i++) {
    var category = books[i].category;
    if (categories.indexOf(category) === -1) {
      categories.push(category);
    }
  }

  var html = "";
  for (var j = 0; j < categories.length; j++) {
    // Count how many books are in this category.
    var count = countBooksInCategory(categories[j]);
    html = html +
      '<a class="category-card" href="products.html?category=' +
        encodeURIComponent(categories[j]) + '">' +
        '<strong>' + categories[j] + '</strong>' +
        '<span>' + count + ' books</span>' +
      '</a>';
  }

  container.innerHTML = html;
}

// A small helper that counts the books in one category.
function countBooksInCategory(category) {
  var count = 0;
  for (var i = 0; i < books.length; i++) {
    if (books[i].category === category) {
      count = count + 1;
    }
  }
  return count;
}

// Run all three functions when the page has loaded.
showFeaturedBooks();
showBestSellers();
showCategories();
