# Modern JavaScript (ES5 & ES6+)

Hands-on JavaScript modules comparing classic ES5 patterns with modern ES6+ language features, ES module exports/imports, and asynchronous REST API calls using `async`/`await` and `fetch`.

## Files & Topics Covered

| File | Topics Demonstrated |
|---|---|
| `index.js` | `var` vs. `let` vs. `const` scoping, traditional vs. arrow functions, object destructuring, `Object.assign` vs. spread (`...`), template literals, `Set`, and named ES module exports (`student`, `item`) |
| `fun.js` | Importing named export `student` from `index.js` |
| `products.js` | Importing named export `item` from `index.js` |
| `async_await.js` | Asynchronous data fetching from the REST Countries API (`restcountries.com`) with `try`/`catch` and HTTP status validation |
| `product.js` | Asynchronous product retrieval from FakeStore API (`fakestoreapi.com/products`) |
| `index.html` | Browser module runner loading `async_await.js` and `product.js` with `<script type="module">` |

## Running Locally

This package uses native ES Modules (`"type": "module"` in `package.json`).

```bash
npm install
node index.js
node fun.js
node products.js
node async_await.js
node product.js
```
