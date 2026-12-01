# Yoseph Mekdim (`@Yosephalpha`)

**Full-Stack Software Engineer & Builder** · **Alpha Intelligence**

Welcome to my GitHub profile and engineering portfolio. I architect and ship full-stack web and mobile platforms across hospitality, restaurant point-of-sale (POS), e-commerce marketplaces, mobility, education, and travel—using **TypeScript, React, React Native (Expo), Node.js, Express, tRPC, GraphQL, Drizzle ORM, MySQL, and MongoDB (MERN/MEAN)**.

![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=flat-square&logo=typescript&logoColor=white)
![React](https://img.shields.io/badge/React-18%2F19-61DAFB?style=flat-square&logo=react&logoColor=black)
![Node.js](https://img.shields.io/badge/Node.js-Express%20%2F%20tRPC-339933?style=flat-square&logo=node.js&logoColor=white)
![GraphQL](https://img.shields.io/badge/GraphQL-Apollo-E10098?style=flat-square&logo=graphql&logoColor=white)
![MySQL](https://img.shields.io/badge/MySQL-Drizzle%20ORM-4479A1?style=flat-square&logo=mysql&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-CSS-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)
![License: MIT](https://img.shields.io/badge/License-MIT-blue?style=flat-square)

---

## Technical Stack

| Layer | Technologies |
|---|---|
| **Frontend & Mobile** | TypeScript, React, React Native (Expo), Vite, Tailwind CSS, Radix UI, Bootstrap 5, HTML5/CSS3 |
| **Backend & APIs** | Node.js, Express.js, tRPC, GraphQL (`express-graphql`, Apollo Client), REST APIs, Zod |
| **Data & Payments** | MySQL / TiDB, Drizzle ORM, MongoDB, Stripe Checkout / Connect / Terminal, Toast & POS Integrations |
| **Testing & DevOps** | Vitest, Testing Library, Docker, pnpm, Git, GitHub |

---

## Flagship Full-Stack Platforms (Private Repositories)

These commercial and community platforms are maintained as separate private repositories under `@Yosephalpha`:

| Platform | Category | Stack & Highlights | Repository |
|---|---|---|---|
| **E-POS AI** | Restaurant POS & Fintech | TypeScript, React, Express/tRPC, Drizzle/MySQL, Stripe Connect/Terminal, Toast catalog import, local print connectors (2,540+ unit tests) | `Yosephalpha/epos-ai` *(Private)* |
| **EthioFoodTable** | Dining & Reservations | Multi-restaurant reservation platform with web portal + React Native (Expo) diner apps, tRPC, Drizzle/MySQL | `Yosephalpha/ethiofoodtable` *(Private)* |
| **Ethiopian Eritrean Market** | Multi-Vendor Marketplace | Cultural grocery marketplace, storefront management, Stripe Connect payouts, dispatch workflows (1,260+ unit tests) | `Yosephalpha/ethiopian-eritrean-market` *(Private)* |
| **Ethio Kitchen & Coffee** | Hospitality & Ordering | Restaurant web platform with menu management, customer reviews, Stripe checkout, and POS integrations | `Yosephalpha/ethio-kitchen-website` *(Private)* |
| **School Management Platform** | EdTech & Operations | Student operations, attendance, fee collection, payroll workflows, and parent messaging bridges | `Yosephalpha/school-management` *(Private)* |
| **ATM Limo Ride** | Mobility & Bookings | Luxury chauffeur and airport transfer booking platform with Stripe Checkout, Twilio SMS, and Resend email | `Yosephalpha/atm-limo-ride` *(Private)* |
| **Explore Ethiopia** | Travel & Tourism | Destination discovery, curated itineraries, interactive maps, and travel guides (170+ unit tests) | `Yosephalpha/explore-ethiopia` *(Private)* |
| **Palisades Wine & Spirits** | Retail E-Commerce | Beverage retail storefront, inventory catalog, barcode/product lookup, and compliance-aware flows (125+ unit tests) | `Yosephalpha/palisades-wine-spirits` *(Private)* |
| **E-Hotelbooking** | Hospitality & Stays | Hotel discovery, room inventory management, bookings, and Stripe payment/refund workflows | `Yosephalpha/e-hotelbooking` *(Private)* |
| **E-Ride** | Urban Mobility | Ride-hailing, dispatch management, and trip lifecycle web platform | `Yosephalpha/e-ride` *(Private)* |
| **Occasion Event Planner** | Event Tech | Interactive event planning, budgeting, guest coordination, and schedule management | `Yosephalpha/occasion-event-planner` *(Private)* |
| **Brothers World Taekwondo** | Academy & Community | Martial arts academy showcase, programs, media gallery, and student inquiry portal | `Yosephalpha/brothers-world-taekwondo` *(Private)* |

---

## Open-Source Portfolio Projects (In This Repository)

The public code projects below are organized directly inside this repository under `projects/`:

| Project | Stack | Description | Docs |
|---|---|---|---|
| **Full-Stack GraphQL E-Commerce** | React 18, Apollo Client, Bootstrap 5, Express, GraphQL | End-to-end product catalog pairing an Express + GraphQL API (`localhost:3001/graphql` with GraphiQL) and a React/Apollo Client storefront UI. | [View Project](./projects/fullstack-graphql-ecommerce/README.md) |
| **Node.js Backend Toolkit** | Node.js, Yargs, Chalk, Core Built-in Modules | Node.js CLI utilities and core runtime demonstrations covering file-system tracking, command-line parsing, HTTP servers, buffers, OS/path/URL utilities, and npm packages. | [View Project](./projects/nodejs-backend-toolkit/README.md) |
| **Modern JavaScript (ES5 & ES6+)** | JavaScript (ES Modules), Fetch API, Async/Await | Implementations comparing ES5 and ES6+ syntax, block scoping, arrow functions, destructuring, spread operators, template literals, `Set`, modular exports, and asynchronous REST calls. | [View Project](./projects/modern-javascript-es6/README.md) |
| **Zomato Restaurant Discovery UI** | HTML5, CSS3, Bootstrap, Responsive Grid | Multi-view restaurant discovery homepage featuring city selection, meal-category quick-search cards, and semantic CSS/HTML layouts. | [View Project](./projects/zomato-frontend-ui/README.md) |

---

## Repository Structure

```text
Yosephalpha/
├── .github/
│   ├── ISSUE_TEMPLATE/
│   │   ├── bug_report.md
│   │   └── feature_request.md
│   └── PULL_REQUEST_TEMPLATE.md
├── projects/
│   ├── fullstack-graphql-ecommerce/   # Express + GraphQL API & React + Apollo Client
│   ├── nodejs-backend-toolkit/        # Node.js CLI apps & core module utilities
│   ├── modern-javascript-es6/         # ES5/ES6+, modules, async/await & Fetch demos
│   └── zomato-frontend-ui/            # Restaurant discovery homepage & HTML/CSS layouts
├── .editorconfig
├── .gitignore
├── CONTRIBUTING.md
├── LICENSE
└── README.md
```

---

## Quick Start

```bash
git clone https://github.com/Yosephalpha/Yosephalpha.git
cd Yosephalpha
```

To run the open-source Full-Stack GraphQL E-Commerce demo locally:

```bash
# Terminal 1 — GraphQL API server (http://localhost:3001/graphql)
cd projects/fullstack-graphql-ecommerce/server && npm install && npm start

# Terminal 2 — React + Apollo Client (http://localhost:3000)
cd projects/fullstack-graphql-ecommerce/client && npm install && npm start
```

---

## Contributing & License

See [CONTRIBUTING.md](./CONTRIBUTING.md) for branch and PR conventions. Public code in this repository is licensed under the [MIT License](./LICENSE).

## Connect

- **GitHub:** [github.com/Yosephalpha](https://github.com/Yosephalpha)
- **Organization:** Alpha Intelligence
