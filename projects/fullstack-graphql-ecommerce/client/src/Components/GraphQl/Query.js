import { gql } from "@apollo/client"

// all the product list calling
export const GET_ALL_PRODUCT_DETAILS  = gql`
query{
  getProducts{
     id,
     title,
     price,
     description,
     category,
     image, 
         rating{
             rate,
            count,
    }

  }
}
`;
// NAME,IMAGE calling
export const GET_BASIC_DETAILS  = gql`
query{
  getProducts{
     id,
     title,
     image,        

  }
}
`;