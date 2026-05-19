// components/Upload
import React, { useState } from "react";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";
import { storage } from "../firebase";

const Upload = () => {
  const [file, setFile] = useState(null);
  const [url, setUrl] = useState("");

  const handleUpload = async () => {
    if (!file) return alert("Selecciona un archivo primero");

    // Referencia en Storage
    const fileRef = ref(storage, `uploads/${file.name}`);

    // Subir archivo
    await uploadBytes(fileRef, file);

    // Obtener URL pública, no logre conectar con storage de firebase, nose si es por actualizacion de plan.
    const downloadURL = await getDownloadURL(fileRef);
    setUrl(downloadURL);

    alert("Archivo subido correctamente");
  };

  return (
    <div className="container mt-4">
      <h2 className="mb-3">Subir archivo</h2>
      <div className="card p-3 shadow-sm">
        <input
          type="file"
          className="form-control mb-3"
          onChange={(e) => setFile(e.target.files[0])}
        />
        <button className="btn btn-primary w-100" onClick={handleUpload}>
          Subir
        </button>

        {url && (
          <div className="mt-3 text-center">
            <p>Archivo disponible en:</p>
            <img src={url} alt="Subido" className="img-fluid rounded shadow-sm" />
          </div>
        )}
      </div>
    </div>
  );
};

export default Upload;
