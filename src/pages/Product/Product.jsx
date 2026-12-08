// Importing React
import React, { useContext } from "react";
import { useParams } from "react-router-dom";

// Importing MUI
import { Box, Container } from "@mui/material";

// Importing components
import ProductDetails from "../../components/Product/ProductDetails";
import Loading from "../../components/Loading/Loading";
import ErrorFeedback from "../../components/Feedback/ErrorFeedback";

// Importing utils
import BasicBreadcrumbs from "../../components/Breadcrumbs/BreadCrumb";

// Importing functions
import ApiHook from "../../api/ApiHooks";

// Importing cart context
import { CartContext } from "../../context/cartContext";

/**
 * Product page.
 *
 * @returns UI for product page
 */
const Product = () => {
 const { id } = useParams();
 const { data, isLoading, isError } = ApiHook(`https://v2.api.noroff.dev/online-shop/${id}`);

 // Setting up the cart functions
 const cart = useContext(CartContext);

 // The hook starts with [] so only treat data as a product once it has an id
 const product = data && !Array.isArray(data) && data.id ? data : null;
 const productAmount = product ? cart.getProductAmount(product.id) : 0;

 return (
  <Box>
   <Container sx={{ mb: 3 }}>
    <BasicBreadcrumbs title={product?.title ?? ""} page={product?.title ?? ""} description={product?.description ?? ""} />
   </Container>

   {isLoading ? (
    <Loading />
   ) : isError || !product ? (
    <Container>
     <ErrorFeedback title="Obs, there is a bug in the system" body="We could not load this product. Please try again later" variant="outlined" />
    </Container>
   ) : (
    <ProductDetails data={product} isError={isError} productAmount={productAmount} cart={cart} />
   )}
  </Box>
 );
};

export default Product;