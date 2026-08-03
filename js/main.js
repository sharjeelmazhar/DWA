// main.js
// This file has the functions that every page needs.
// The main job is to look after the shopping cart.
// I store the cart in localStorage so it stays even after the page is refreshed.

// The key I use to save the cart in localStorage.
var CART_KEY = "londonBookStoreCart";

// ---------- Cart storage helpers ----------

// Read the cart from localStorage and turn it back into an array.
// If there is nothing saved yet, I just return an empty array.
function getCart() {
  var saved = localStorage.getItem(CART_KEY);
  if (saved === null) {
    return [];
  }
  return JSON.parse(saved);
}

// Save the cart array back into localStorage as text.
function saveCart(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
}

// Find a book in the books list (from books.js) by its id.
function findBookById(id) {
  for (var i = 0; i < books.length; i++) {
    if (books[i].id === id) {
      return books[i];
    }
  }
  return null;
}

// ---------- Cart actions ----------

// Add a book to the cart. If it is already there, just add to the quantity.
function addToCart(bookId, quantity) {
  if (quantity === undefined) {
    quantity = 1;
  }

  var cart = getCart();
  var alreadyInCart = false;

  for (var i = 0; i < cart.length; i++) {
    if (cart[i].id === bookId) {
      cart[i].quantity = cart[i].quantity + quantity;
      alreadyInCart = true;
    }
  }

  // If the book was not in the cart, add a new line for it.
  if (alreadyInCart === false) {
    cart.push({ id: bookId, quantity: quantity });
  }

  saveCart(cart);
  updateCartCount();

  var book = findBookById(bookId);
  if (book !== null) {
    showToast(book.title + " added to your basket");
  }
}

// Remove a book completely from the cart.
function removeFromCart(bookId) {
  var cart = getCart();
  var newCart = [];

  // Keep every item except the one we want to remove.
  for (var i = 0; i < cart.length; i++) {
    if (cart[i].id !== bookId) {
      newCart.push(cart[i]);
    }
  }

  saveCart(newCart);
  updateCartCount();
}

// Change the quantity of one book by an amount (+1 or -1).
// If the quantity drops to 0 the book is removed.
function changeQuantity(bookId, amount) {
  var cart = getCart();

  for (var i = 0; i < cart.length; i++) {
    if (cart[i].id === bookId) {
      cart[i].quantity = cart[i].quantity + amount;
      if (cart[i].quantity < 1) {
        removeFromCart(bookId);
        return;
      }
    }
  }

  saveCart(cart);
  updateCartCount();
}

// Add up how many books are in the cart in total.
function getCartCount() {
  var cart = getCart();
  var count = 0;
  for (var i = 0; i < cart.length; i++) {
    count = count + cart[i].quantity;
  }
  return count;
}

// Work out the total price of everything in the cart.
function getCartTotal() {
  var cart = getCart();
  var total = 0;
  for (var i = 0; i < cart.length; i++) {
    var book = findBookById(cart[i].id);
    if (book !== null) {
      total = total + book.price * cart[i].quantity;
    }
  }
  return total;
}

// ---------- Small display helpers ----------

// Show a price as pounds, for example 8.5 becomes "£8.50".
function formatPrice(amount) {
  return "£" + amount.toFixed(2);
}

// Update the little number next to the cart link in the navigation bar.
function updateCartCount() {
  var countElement = document.getElementById("cart-count");
  if (countElement !== null) {
    countElement.textContent = getCartCount();
  }
}

// Show a small pop-up message in the corner for a couple of seconds.
function showToast(message) {
  var toast = document.getElementById("toast");
  if (toast === null) {
    return;
  }
  toast.textContent = message;
  toast.classList.add("show");

  // Hide the message again after 2 seconds.
  setTimeout(function () {
    toast.classList.remove("show");
  }, 2000);
}

// Build the HTML for one book card. The home page and the products page
// both show book cards, so I made one function they can share.
function bookCardHTML(book) {
  return (
    '<article class="book-card">' +
      '<a href="product-details.html?id=' + book.id + '">' +
        '<img src="' + book.image + '" alt="Front cover of ' + book.title +
          ' by ' + book.author + '">' +
      '</a>' +
      '<div class="book-card-body">' +
        '<span class="category-tag">' + book.category + '</span>' +
        '<h3><a href="product-details.html?id=' + book.id + '">' +
          book.title + '</a></h3>' +
        '<p class="author">by ' + book.author + '</p>' +
        '<p class="price">' + formatPrice(book.price) + '</p>' +
        '<div class="card-actions">' +
          '<a class="btn btn-outline btn-small" href="product-details.html?id=' +
            book.id + '">Details</a>' +
          '<button class="btn btn-accent btn-small" ' +
            'onclick="addToCart(' + book.id + ')">Add to Cart</button>' +
        '</div>' +
      '</div>' +
    '</article>'
  );
}

// Read a value from the web address, for example the "id" in
// product-details.html?id=3
function getQueryParameter(name) {
  var params = new URLSearchParams(window.location.search);
  return params.get(name);
}

// When any page finishes loading, update the cart counter straight away.
document.addEventListener("DOMContentLoaded", function () {
  updateCartCount();
});
