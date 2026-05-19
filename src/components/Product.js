import React from "react";

const Product = ({ product, onAdd }) => {
  return (
    <div>
      <p>{product.name} - ${product.price}</p>
      <button onClick={() => onAdd(product)}>Agregar al carrito</button>
    </div>
  );
};

export default Product;