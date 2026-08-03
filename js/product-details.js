// product-details.js
// This code runs on the product details page.
// It reads the book id from the web address and shows that one book.

// Turn the availability text into a CSS class so we can colour it.
function availabilityClass(availability) {
  if (availability === "In Stock") {
    return "in-stock";
  } else if (availability === "Limited Stock") {
    return "limited-stock";
  } else {
    return "out-of-stock";
  }
}

// Show the details of one book on the page.
function showProduct() {
  var container = document.getElementById("product-container");

  // Read the id from the web address, e.g. product-details.html?id=3
  var idText = getQueryParameter("id");
  var id = Number(idText);

  var book = findBookById(id);

  // If the book was not found, show a friendly message instead of crashing.
  if (book === null) {
    container.innerHTML =
      '<div class="empty-message">' +
        '<h1>Sorry, we could not find that book</h1>' +
        '<p>The book you are looking for may have been moved.</p>' +
        '<a class="btn" href="products.html">Browse all books</a>' +
      '</div>';
    return;
  }

  // Set the browser tab title to the book title (good for SEO).
  document.title = book.title + " - London Online Book Store";

  // Work out whether the "Add to Cart" button should be turned off.
  var soldOut = (book.availability === "Out of Stock");
  var addButton;
  if (soldOut === true) {
    addButton = '<button class="btn btn-accent" disabled>Out of Stock</button>';
  } else {
    addButton = '<button class="btn btn-accent" id="add-button">Add to Cart</button>';
  }

  container.innerHTML =
    '<div class="product-details">' +
      '<div class="product-image">' +
        '<img src="' + book.image + '" alt="Front cover of ' + book.title +
          ' by ' + book.author + '">' +
      '</div>' +
      '<div class="product-info">' +
        '<span class="category-tag">' + book.category + '</span>' +
        '<h1>' + book.title + '</h1>' +
        '<p class="product-author">by ' + book.author + '</p>' +
        '<p class="product-price">' + formatPrice(book.price) + '</p>' +
        '<p>' + book.description + '</p>' +
        '<ul class="product-meta">' +
          '<li><strong>Author</strong> ' + book.author + '</li>' +
          '<li><strong>Category</strong> ' + book.category + '</li>' +
          '<li><strong>Availability</strong> ' +
            '<span class="' + availabilityClass(book.availability) + '">' +
            book.availability + '</span></li>' +
        '</ul>' +
        '<div class="add-row">' +
          '<div class="quantity-selector">' +
            '<button type="button" id="decrease" aria-label="Decrease quantity">-</button>' +
            '<input type="text" id="quantity" value="1" ' +
              'aria-label="Quantity" readonly>' +
            '<button type="button" id="increase" aria-label="Increase quantity">+</button>' +
          '</div>' +
          addButton +
        '</div>' +
      '</div>' +
    '</div>';

  // Only add the button behaviour if the book is not sold out.
  if (soldOut === false) {
    setUpButtons(book);
  }
}

// Make the quantity buttons and the add to cart button work.
function setUpButtons(book) {
  var quantityInput = document.getElementById("quantity");

  // The minus button lowers the quantity, but never below 1.
  document.getElementById("decrease").addEventListener("click", function () {
    var current = Number(quantityInput.value);
    if (current > 1) {
      quantityInput.value = current - 1;
    }
  });

  // The plus button raises the quantity.
  document.getElementById("increase").addEventListener("click", function () {
    var current = Number(quantityInput.value);
    quantityInput.value = current + 1;
  });

  // The add to cart button adds the chosen quantity to the cart.
  document.getElementById("add-button").addEventListener("click", function () {
    var quantity = Number(quantityInput.value);
    addToCart(book.id, quantity);
  });
}

// Show the product as soon as the page loads.
showProduct();
