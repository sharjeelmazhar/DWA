# Presentation Notes &ndash; London Online Book Store

These are my speaking notes for an 8&ndash;10 minute presentation about my
Web Development project. They are written the way I would actually say them, so
I can talk through the project confidently in a viva.

---

## 1. Project Overview (about 1 minute)

- My project is called **London Online Book Store**. It is an online bookstore website.
- I built it with only **HTML, CSS and vanilla JavaScript**. There is no
  framework and no backend &ndash; everything runs in the browser.
- The idea was to make a small but complete shopping website: you can browse
  books, look at a single book in detail, add books to a basket, change the
  quantities and see the total. All prices are in **British Pounds**.
- I took visual inspiration from real bookshop websites, but the design and all
  of the code are my own.

## 2. Folder Structure (about 1 minute)

- I split the project into separate files instead of putting everything in one
  place, because it is cleaner and easier to find things.
- There are **six HTML pages**: home, products, product details, cart, about
  and contact.
- All of the styling is in one file, **`css/style.css`**.
- The JavaScript is split by job inside the **`js/`** folder:
  - `books.js` holds the book data,
  - `main.js` has the shared cart code,
  - and then each page has its own small file, like `products.js` and
    `cart.js`.
- The book cover images are in the **`New_Images/`** folder, the logo and
  banner SVGs are in **`images/`**, and my accessibility evidence is in the
  **`evidence/`** folder.

## 3. HTML (about 1 minute)

- I used **semantic HTML** so the page structure makes sense. For example I
  used `<header>`, `<nav>`, `<main>`, `<section>`, `<article>` and `<footer>`.
- I kept a proper **heading order**: one `<h1>` per page, then `<h2>` for the
  sections, then `<h3>` inside them.
- Every page has SEO basics in the `<head>`: a **title**, a **meta
  description**, and the **viewport** tag so it works on phones.
- The header and footer are the same on every page so the site feels
  consistent.

## 4. CSS (about 1.5 minutes)

- I used **CSS variables** at the top of the stylesheet for my colours, so if I
  want to change a colour I only change it in one place.
- The navigation bar uses **Flexbox** to line the items up in a row.
- The book cards and the footer use **CSS Grid**. I used
  `grid-template-columns: repeat(auto-fill, minmax(210px, 1fr))` so the number
  of columns changes automatically depending on the screen width.
- I added **hover effects and transitions** &ndash; for example the book cards
  lift up slightly and the buttons change colour smoothly.
- I used **rounded corners and soft shadows** to make the cards look modern but
  simple.
- My real book covers all have **different widths and heights**, so I put each
  one in a fixed-size image area and used **`object-fit: contain`**. That shows
  the whole cover without stretching or cropping it, and every product card
  stays exactly the same size and lines up neatly.

## 5. JavaScript and DOM Manipulation (about 2 minutes)

This is the most important part of the project.

- All of my book information is stored in **one array of objects** in
  `books.js`. Each book is an object with an id, title, author, category,
  price and so on.
- I use **DOM manipulation** to build the pages from that data. For example, on
  the home page my `bookCardHTML()` function builds the HTML for one book card,
  and I loop through the books to create all of the cards.
- **Pagination:** on the products page I show six books per page. I work out
  which books belong on the current page using a start and end index, and I
  build the page-number buttons with a `for` loop. When you click a button, the
  `showPage()` function redraws the grid.
- **The shopping cart** is the part I am most proud of:
  - `addToCart()` adds a book, or increases the quantity if it is already in
    the basket.
  - `changeQuantity()` handles the plus and minus buttons.
  - `removeFromCart()` takes a book out.
  - `getCartTotal()` adds up the price of everything.
  - I save the cart in **`localStorage`** so it stays after a refresh, and I
    update the little **counter** in the navigation bar.

*If the lecturer asks "why did you write this function?" I can point to any of
these and explain it does one clear job.*

## 6. Responsive Design (about 1 minute)

- I used **media queries** so the layout changes on smaller screens.
- On tablets, the product details page changes from two columns to one column.
- On phones, the navigation stacks vertically, the book grid shows fewer
  columns, and the cart table can scroll sideways so nothing breaks.
- I tested this by making the browser window narrow and by using the phone view
  in the developer tools.

## 7. Accessibility (about 1 minute)

- I added **alt text** to every image so screen readers can describe them.
- Every form field has a proper **`<label>`**.
- I added a **skip link** so keyboard users can jump straight to the content.
- I made sure the **focus outline** is clearly visible when you tab through the
  page.
- I tested the site with an accessibility audit (axe-core, the same engine
  Lighthouse uses). It first found some **colour-contrast** problems on my
  buttons, so I made the accent colour darker until it passed. The before and
  after screenshots are in my evidence folder.

## 8. Shopping Cart Demo (about 1 minute)

*(I will do this live if I can.)*

- Add a couple of books from the products page &ndash; the counter goes up.
- Open the cart &ndash; the books are listed with a total.
- Use the plus and minus buttons &ndash; the total updates straight away.
- Refresh the page &ndash; the basket is still there because of `localStorage`.
- Remove everything &ndash; the empty-basket message appears.

## 9. Challenges (about 30 seconds)

- Getting the **pagination** right took a few tries &ndash; I had to think
  carefully about the start and end index for each page.
- Making the **cart total** stay correct when quantities change meant I had to
  redraw the cart after every button click.
- Fixing the **colour contrast** taught me that a colour can look nice but still
  fail an accessibility test, so testing really matters.

## 10. Possible Future Improvements (about 30 seconds)

- Add a **search box** to find a book by its title.
- Add **sorting**, for example by price low-to-high.
- Save a **wishlist** as well as the basket.
- Add a proper **checkout page** (although a real one would need a backend,
  which was not allowed for this assignment).

---

**Thank you &ndash; I am happy to answer any questions.**
