// Importing React
import React, { useState } from "react";
import { Link } from "react-router-dom";

// Importing MUI
import { Card, CardActionArea, CardContent, CardMedia, Typography, Box, Rating } from "@mui/material";

const PLACEHOLDER =
 "data:image/svg+xml;utf8," +
 encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="300"><rect width="100%" height="100%" fill="#2b2b2b"/><text x="50%" y="50%" fill="#888" font-family="sans-serif" font-size="20" text-anchor="middle" dominant-baseline="middle">No image</text></svg>`
 );

/**
 * Card showing a short summary of a product.
 *
 * @param {object} props
 * @param {object} props.product Product from the api
 * @returns Product card
 */
const ProductCard = ({ product }) => {
 const { id, title, price, discountedPrice, rating } = product;
 const [imageFailed, setImageFailed] = useState(false);

 // v2 api: image.url — v1 / normalized: imageUrl
 const src = product.image?.url ?? product.imageUrl ?? "";
 const alt = product.image?.alt || title;

 const hasDiscount = discountedPrice < price;
 const discountPercent = hasDiscount ? Math.round(((price - discountedPrice) / price) * 100) : 0;

 return (
  <Card sx={{ height: "100%", position: "relative" }}>
   <CardActionArea component={Link} to={`/product/${id}`} sx={{ height: "100%" }}>
    {hasDiscount && (
     <Box
      sx={{
       position: "absolute",
       top: 8,
       right: 8,
       px: 1,
       py: 0.5,
       bgcolor: "error.main",
       color: "error.contrastText",
       borderRadius: 1,
       fontSize: 14,
       fontWeight: "bold",
       zIndex: 1,
      }}
     >
      -{discountPercent}%
     </Box>
    )}

    <CardMedia
     component="img"
     height="220"
     image={imageFailed || !src ? PLACEHOLDER : src}
     alt={alt}
     loading="lazy"
     onError={() => setImageFailed(true)}
     sx={{ objectFit: "cover" }}
    />

    <CardContent>
     <Typography gutterBottom variant="h6" component="h3" noWrap>
      {title}
     </Typography>
     <Rating value={rating ?? 0} precision={0.5} readOnly size="small" />
     <Box sx={{ mt: 1, display: "flex", gap: 1, justifyContent: "center", alignItems: "baseline" }}>
      <Typography variant="subtitle1" fontWeight="bold">
       {discountedPrice} kr
      </Typography>
      {hasDiscount && (
       <Typography variant="body2" color="text.secondary" sx={{ textDecoration: "line-through" }}>
        {price} kr
       </Typography>
      )}
     </Box>
    </CardContent>
   </CardActionArea>
  </Card>
 );
};

export default ProductCard;