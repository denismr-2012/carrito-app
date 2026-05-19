// components/Form
import React, { useState } from "react";
import SimpleReactValidator from "simple-react-validator";
import { collection, addDoc } from "firebase/firestore";
import { db } from "../firebase";

const Form = () => {
  const [formData, setFormData] = useState({ name: "", email: "" });
  const [validator] = useState(new SimpleReactValidator());

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (validator.allValid()) {
      await addDoc(collection(db, "usuarios"), formData);
      alert("Datos guardados en Firestore");
      setFormData({ name: "", email: "" });
    } else {
      validator.showMessages();
    }
  };

  return (
    <div className="container mt-4">
      <h2 className="mb-3">Formulario de Registro</h2>
      <form onSubmit={handleSubmit} className="p-3 border rounded shadow-sm bg-light">
        <div className="mb-3">
          <label className="form-label">Nombre</label>
          <input
            name="name"
            className="form-control"
            placeholder="Ingresa tu nombre"
            value={formData.name}
            onChange={handleChange}
          />
          <div className="text-danger">
            {validator.message("name", formData.name, "required|min:3")}
          </div>
        </div>

        <div className="mb-3">
          <label className="form-label">Correo</label>
          <input
            name="email"
            type="email"
            className="form-control"
            placeholder="Ingresa tu correo"
            value={formData.email}
            onChange={handleChange}
          />
          <div className="text-danger">
            {validator.message("email", formData.email, "required|email")}
          </div>
        </div>

        <button type="submit" className="btn btn-primary w-100">
          Enviar
        </button>
      </form>
    </div>
  );
};

export default Form;
