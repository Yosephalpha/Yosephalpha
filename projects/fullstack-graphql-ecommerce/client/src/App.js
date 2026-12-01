import { 
  ApolloClient, 
  ApolloProvider, 
  HttpLink, 
  InMemoryCache 
} from "@apollo/client";
import ProductList from "./Components/ProductList";

function App() {
  let client = new ApolloClient({
    cache: new InMemoryCache(),
    link: new HttpLink({
        uri: `http://localhost:3001/graphql`,
    }),
});
  return (
    <div >
      <ApolloProvider client={client}>
      <ProductList/>
      </ApolloProvider>

    </div>
  );
}
export default App;
