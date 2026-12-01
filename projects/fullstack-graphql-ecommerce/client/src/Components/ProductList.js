import { useQuery } from '@apollo/client';
import React, { useEffect, useState } from 'react';
import { GET_ALL_PRODUCT_DETAILS } from './GraphQl/Query';


function ProductList() {
   const { data } = useQuery(GET_ALL_PRODUCT_DETAILS);
   const [productList, setProductList] = useState([]);

   useEffect(() => {
      if (data !== undefined) {
         setProductList(data.getProducts);
      }
      console.log(data);
   }, [data]);
  
   return (
      <>     
     <section className='container-fluid'>
     <section className='row justify-content-center' >
          {
               productList.map((product, index) =>{
                  return (
                    <article
                        key={index}
                        className="card col-3 gap-3 m-3" 
                        style={{width: "18rem"}} 
                        title={product.title}>
                     <img 
                        src= {product.image}
                        className="card-img-top w-100" 
                        style={
                            {height: "20rem",
                            padding :"2rem"
                           }}
                        alt={product.title}
                                                
                        />
                     <section className="card-body">
                           <h5 className="card-title">{ product.title.substring(0,20)}</h5>
                           <p className="card-text">${product.price} /-</p>
                           <a href="#" className="btn btn-primary">Explore</a>
                        </section>
                        </article>
                        )               
               })
          }
      </section>
     </section>

     
      </>
   );
}

export default ProductList;
