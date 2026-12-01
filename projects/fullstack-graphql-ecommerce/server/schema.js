
const {
     GraphQLSchema, 
     GraphQLObjectType,
      GraphQLList, 
      GraphQLInt, 
      GraphQLString, 
      GraphQLFloat
     } = require("graphql");
const products = require("./db.json");

const RatingType = new GraphQLObjectType({
    name: "Rating",
    fields: () => ({
        rate: { type: GraphQLFloat },
        count: { type: GraphQLInt },
    })
});

const ProductType = new GraphQLObjectType({
    name: "Product",
    fields: () => ({
        id: { type: GraphQLInt },
        title: { type: GraphQLString },
        price: { type: GraphQLFloat },
        description: { type: GraphQLString },
        category: { type: GraphQLString },
        image: { type: GraphQLString },
        rating: { type: RatingType }
    })
});

const RootQuery = new GraphQLObjectType({
    name: "RootQueryType",
    fields: {
        getProducts: {
            type: new GraphQLList(ProductType),
            args: { count: { type: GraphQLInt } },
            resolve(parent, args) {
                // SELECT * FROM PRODUCT ...... sql query  LIMIT 0,count
                //  Product.find().......... magoDb limit(count)
                return products.slice(0, args.count);  // Return the list of products limited by count
            }
        }
    }
});

const schema = new GraphQLSchema({
    query: RootQuery
});

module.exports = schema;

