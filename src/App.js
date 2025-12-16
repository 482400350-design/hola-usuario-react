import { useState } from "react";
import "./App.css";

function App() {
  const [nombre, setNombre] = useState("");

  return (
    <div className="container">
      <h1>Hola {nombre}</h1>

      <input
        type="text"
        placeholder="Escribe tu nombre"
        onChange={(e) => setNombre(e.target.value)}
      />
    </div>
  );
}

export default App;

