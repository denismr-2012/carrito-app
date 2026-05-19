// src/components/ProductList.js
import React, { useState } from "react";

// Importar imágenes
import rodamientoImg from "../assets/images/PRODUCTOS_Mesa-de-trabajo-1-copia-6.jpg";
import alternadorImg from "../assets/images/descarga.webp";
import bobinaImg from "../assets/images/th.webp";

const ProductList = () => {
  const [cart, setCart] = useState([]);

  const products = [
    { id: 1, name: "Rodamiento", price: 22500, image: rodamientoImg },
    { id: 2, name: "Alternador", price: 81200, image: alternadorImg },
    { id: 3, name: "Bobina", price: 15000, image: bobinaImg },
  ];

  const addToCart = (product) => {
    setCart([...cart, product]);
  };

  return (
    <div className="container mt-4">
      <h2 className="mb-3">Lista de Productos</h2>
      <div className="row">
        {products.map((product) => (
          <div key={product.id} className="col-md-4 mb-3">
            <div className="card shadow-sm h-100">
                <img
                src={product.image}
                alt={product.name}
                className="card-img-top"
                style={{ height: "150px", objectFit: "cover" }}
              />
              <div className="card-body">
                <h5 className="card-title">{product.name}</h5>
                <p className="card-text">Precio: ${product.price}</p>
                <button
                  className="btn btn-primary w-100"
                  onClick={() => addToCart(product)}
                >
                  Agregar al carrito
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <h3 className="mt-4">Carrito</h3>
      <ul className="list-group">
        {cart.map((item, index) => (
          <li
            key={index}
            className="list-group-item d-flex justify-content-between align-items-center"
          >
            <div className="d-flex align-items-center">
              <img
                src={item.image}
                alt={item.name}
                style={{
                  width: "50px",
                  height: "50px",
                  objectFit: "cover",
                  marginRight: "10px",
                }}
              />
              {item.name}
            </div>
            <span className="badge bg-secondary">${item.price}</span>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ProductList;
