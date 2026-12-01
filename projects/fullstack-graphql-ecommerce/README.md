# Full-Stack GraphQL E-Commerce

A full-stack product catalog application combining a **Node.js / Express / GraphQL** backend API with a **React 18 / Apollo Client / Bootstrap 5** frontend storefront.

## Architecture

```text
fullstack-graphql-ecommerce/
├── server/
│   ├── serve.js        # Express server with CORS and /graphql + GraphiQL endpoint (port 3001)
│   ├── schema.js       # GraphQLSchema with ProductType, RatingType, and getProducts query
│   ├── db.json         # Product catalog dataset
│   └── package.json
└── client/
    ├── public/
    ├── src/
    │   ├── App.js                        # ApolloClient & ApolloProvider configuration
    │   ├── index.js                      # React 18 root mount & Bootstrap styles
    │   └── Components/
    │       ├── ProductList.js            # Product card grid rendered via Apollo useQuery
    │       └── GraphQl/Query.js          # GET_ALL_PRODUCT_DETAILS & GET_BASIC_DETAILS queries
    └── package.json
```

## GraphQL Schema & Sample Query

The API exposes `http://localhost:3001/graphql` with interactive **GraphiQL** enabled.

```graphql
query {
  getProducts(count: 6) {
    id
    title
    price
    description
    category
    image
    rating {
      rate
      count
    }
  }
}
```

## Getting Started

### Prerequisites

- Node.js (v18+ recommended) and npm

### 1. Start the GraphQL Server

```bash
cd server
npm install
npm start
```

The server starts on `http://localhost:3001/graphql`. Open that URL in a browser to explore the schema using GraphiQL.

### 2. Start the React Client

In a second terminal:

```bash
cd client
npm install
npm start
```

The React application opens at `http://localhost:3000` and queries the local GraphQL server via Apollo Client.
