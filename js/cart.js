// cart.js
// This code runs on the cart page.
// It draws the cart, works out the total, and handles the buttons for
// removing items and changing quantities.

// Draw the whole cart on the page.
function showCart() {
  var container = document.getElementById("cart-container");
  var cart = getCart();

  // If the cart is empty, show a friendly message instead of a table.
  if (cart.length === 0) {
    container.innerHTML =
      '<div class="empty-message">' +
        '<h2>Your basket is empty</h2>' +
        '<p>Looks like you have not added any books yet.</p>' +
        '<a class="btn" href="products.html">Start shopping</a>' +
      '</div>';
    return;
  }

  // Build the rows of the table, one row per book.
  var rows = "";
  for (var i = 0; i < cart.length; i++) {
    var book = findBookById(cart[i].id);
    if (book === null) {
      continue; // Skip anything that no longer exists.
    }

    var quantity = cart[i].quantity;
    var lineTotal = book.price * quantity;

    rows = rows +
      '<tr>' +
        '<td>' +
          '<div class="cart-item-info">' +
            '<img src="' + book.image + '" alt="Cover of ' + book.title + '">' +
            '<div>' +
              '<strong>' + book.title + '</strong><br>' +
              '<span class="author">by ' + book.author + '</span>' +
            '</div>' +
          '</div>' +
        '</td>' +
        '<td>' + formatPrice(book.price) + '</td>' +
        '<td>' +
          '<div class="quantity-selector">' +
            '<button type="button" aria-label="Decrease quantity" ' +
              'onclick="onChangeQuantity(' + book.id + ', -1)">-</button>' +
            '<input type="text" value="' + quantity + '" ' +
              'aria-label="Quantity of ' + book.title + '" readonly>' +
            '<button type="button" aria-label="Increase quantity" ' +
              'onclick="onChangeQuantity(' + book.id + ', 1)">+</button>' +
          '</div>' +
        '</td>' +
        '<td>' + formatPrice(lineTotal) + '</td>' +
        '<td>' +
          '<button class="btn btn-outline btn-small" ' +
            'onclick="onRemove(' + book.id + ')">Remove</button>' +
        '</td>' +
      '</tr>';
  }

  // Put the table and the total together on the page.
  container.innerHTML =
    '<div class="cart-table-wrapper">' +
      '<table class="cart-table">' +
        '<thead>' +
          '<tr>' +
            '<th>Book</th>' +
            '<th>Price</th>' +
            '<th>Quantity</th>' +
            '<th>Subtotal</th>' +
            '<th>Remove</th>' +
          '</tr>' +
        '</thead>' +
        '<tbody>' + rows + '</tbody>' +
      '</table>' +
    '</div>' +
    '<div class="cart-summary">' +
      '<div class="cart-summary-box">' +
        '<div class="total-row">' +
          '<span>Total</span>' +
          '<span>' + formatPrice(getCartTotal()) + '</span>' +
        '</div>' +
        '<button class="btn btn-accent" style="width:100%" ' +
          'onclick="onCheckout()">Checkout</button>' +
        '<button class="btn btn-outline btn-small" style="width:100%;margin-top:10px" ' +
          'onclick="onClearCart()">Clear basket</button>' +
      '</div>' +
    '</div>';
}

// Called when a plus or minus button is clicked.
function onChangeQuantity(bookId, amount) {
  changeQuantity(bookId, amount);
  showCart(); // Redraw so the totals update.
}

// Called when a remove button is clicked.
function onRemove(bookId) {
  removeFromCart(bookId);
  showCart();
}

// Empty the whole basket.
function onClearCart() {
  saveCart([]);
  updateCartCount();
  showCart();
}

// A pretend checkout. There is no backend, so we just say thank you.
function onCheckout() {
  saveCart([]);
  updateCartCount();
  var container = document.getElementById("cart-container");
  container.innerHTML =
    '<div class="success-box">' +
      '<strong>Thank you for your order!</strong> This is a demonstration ' +
      'store, so no payment has been taken and no books will be shipped.' +
    '</div>' +
    '<div class="empty-message">' +
      '<a class="btn" href="products.html">Continue shopping</a>' +
    '</div>';
}

// Draw the cart when the page loads.
showCart();
