// src/App.js
import React from "react";
import ProductList from "./components/ProductList";
import Form from "./components/Form";
import AuthForm from "./components/AuthForm";
import Upload from "./components/Upload"; // ya importado

function App() {
  return (
    <div className="App">
      <header className="bg-dark text-white text-center py-3 mb-4">
        <h1>Examen Final: Programacion de Componentes</h1>
      </header>

      <div className="container">
        <div className="row">
          <div className="col-md-6 mb-4">
            <ProductList />
          </div>

          <div className="col-md-6 mb-4">
            <Form />
            <AuthForm />
            <Upload />
          </div>
        </div>
      </div>

      <footer className="bg-light text-center py-3 mt-4 border-top">
        <small>© 2026 Carrito App - Proyecto React con Firebase</small>
      </footer>
    </div>
  );
}

export default App;
