# London Online Book Store

London Online Book Store is a fictional online bookstore built as a first-year
university Web Development assignment. It is a **front-end only** website made
with plain HTML, CSS and vanilla JavaScript &mdash; there is no framework, no
library and no backend.

The theme (an online bookstore) was inspired by the general look and feel of
sites like Liberty Books, but the design, colours, layout and code are all my
own original work. All prices are shown in British Pounds (£).

![Home page](evidence/screenshot-home.png)

## Project Overview

The site lets a visitor browse a catalogue of 24 books, look at the details of
a single book, add books to a shopping basket, change the quantities and see a
running total. The basket is saved in the browser using `localStorage`, so it
is still there after the page is refreshed.

## Features

- **Home page** with a logo, navigation bar, hero banner, Featured Books,
  Best Sellers and a "Browse by Category" section.
- **Products page** that shows the whole catalogue **six books per page** with
  working **pagination** and a **category filter**, all done with JavaScript
  DOM manipulation.
- **Product Details page** with a large cover image, title, author,
  description, category, price, availability, a quantity selector and an
  Add to Cart button. The book is chosen from the web address, for example
  `product-details.html?id=8`.
- **Shopping Cart** that can add items, remove items, increase and decrease
  quantities, calculates the total automatically, shows an empty-basket
  message and updates a **cart counter** in the navigation bar. The cart is
  saved with `localStorage`.
- **About page** describing the fictional bookstore.
- **Contact page** with a form (Name, Email, Subject, Message) that uses
  **client-side validation only** and shows a success message. No emails are
  sent and there is no backend.
- **Responsive design** that works on desktop, tablet and mobile.
- **Accessibility** features such as semantic HTML, alt text, form labels,
  a skip link, visible focus outlines and good colour contrast.

## Technologies Used

- **HTML5** &ndash; semantic structure (`header`, `nav`, `main`, `section`,
  `article`, `footer`).
- **CSS3** &ndash; Flexbox, CSS Grid, media queries, transitions and hover
  effects. All the styling is in one stylesheet, `css/style.css`.
- **Vanilla JavaScript** &ndash; DOM manipulation, functions, arrays, objects
  and `localStorage`. No jQuery or any other library.
- **Images** &ndash; the book covers are real cover images stored in the
  `New_Images/` folder (a mix of `.jpg`, `.webp` and `.png`). Because they come
  in different shapes and sizes, I display them inside fixed-size containers
  with `object-fit: contain` so every product card stays the same size without
  stretching or cropping the artwork. The logo, hero banner and favicon are
  simple SVG files that are drawn in the browser.

## Folder Structure

```
DWA/
├── index.html              Home page
├── products.html           Products page (with pagination)
├── product-details.html    Single book page
├── cart.html               Shopping basket page
├── about.html              About page
├── contact.html            Contact page (with form validation)
├── css/
│   └── style.css           All of the styles for the site
├── js/
│   ├── books.js            The book data (one array of 24 books)
│   ├── main.js             Shared code: the cart and the cart counter
│   ├── home.js             Fills in the home page sections
│   ├── products.js         Pagination and category filter
│   ├── product-details.js  Shows one book and its quantity selector
│   ├── cart.js             Draws the basket and its buttons
│   └── contact.js          Validates the contact form
├── images/                 Logo, hero banner and favicon (SVG)
├── New_Images/             Book cover images (JPG / WEBP / PNG)
├── media/                  Spare folder for any extra media
├── evidence/               Accessibility audit screenshots (before / after)
└── README.md               This file
```

## How to Run the Project

Because this is a plain front-end website, it is very easy to run.

**Option 1 &ndash; open the file directly**

1. Download or clone this repository.
2. Double-click `index.html` to open it in your web browser.

**Option 2 &ndash; use a small local server (recommended)**

Opening the pages through a local server avoids any browser restrictions and
is the closest to how a real website works. If you have Python installed:

```bash
# from inside the project folder
python3 -m http.server 8000
```

Then open `http://localhost:8000` in your browser.

You can also use the **Live Server** extension in VS Code and click
"Go Live".

## Accessibility Testing (Evidence)

I tested the site for accessibility using the **axe-core** engine, which is the
same accessibility engine that Google Chrome Lighthouse uses. The before and
after reports are saved in the `evidence/` folder:

| File | What it shows |
|------|----------------|
| `Problem1.png` | The audit **before** fixes &ndash; 24 colour-contrast issues. |
| `Fix1.png`     | The audit **after** fixes &ndash; 0 issues. |
| `Problem2.png` | The browser console **before** &ndash; a 404 error. |
| `Fix2.png`     | The browser console **after** &ndash; no errors. |

**What I found and fixed:**

1. **Colour contrast** &ndash; the warm accent colour used on the buttons did
   not have enough contrast with the white text. I made the accent colour
   darker so it passes the WCAG AA contrast rule.
2. **Missing favicon** &ndash; the browser was asking for a `favicon.ico` file
   that did not exist, which showed a 404 error in the console. I added a small
   SVG favicon and linked it on every page.

After the fixes, every page passes the audit with **no violations** and the
browser console is clean.

## A Note on the Book Content

The book titles, authors and cover images are real, well-known books used only
as sample content to make this university project look realistic. They are not
being sold and no commercial use is intended &ndash; this is a student project
for a Web Development assignment.

---

*This project was created for a first-year university Web Development
assignment.*
