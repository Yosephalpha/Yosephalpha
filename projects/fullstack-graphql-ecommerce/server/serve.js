
const express = require('express');
const server = express();

// convert server to graphql sever
const glHandler = require('express-graphql');
const schema = require('./schema');
const cors = require('cors')

server.use(cors());  // to enable the cors the to enject the policey or service we use use key

// express Routing
server.all(
    "/graphql",
      glHandler({
          schema : schema,
           graphiql:true,
}));

// Port 3001
const PORT  = 3001;
server.listen (PORT, ()=>{
    console.log('Server is running at port ', PORT);

});
  