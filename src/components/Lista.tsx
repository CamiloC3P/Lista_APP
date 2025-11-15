import { useState } from "react";

function Lista() {
  const [items, setItems] = useState([
    "James David Rodriguez",
    "Luis Fernando Diaz",
    "Daniel Muñoz",
  ]);
  const [newItem, setNewItem] = useState("");

  const handleAddItem = () => {
    if (newItem.trim()) {
      setItems([...items, newItem]);
      setNewItem("");
    }
  };

  const handleDeleteItem = (indexToRemove: number) => {
    const newItems = items.filter((_, index) => index !== indexToRemove);
    setItems(newItems);
  };

  return (
    <div>
      <h1>Lista Dinámica</h1>
      <hr className="border border-danger border-2 opacity-50" />
      <h3>Creado Por: Cristian Camilo Cortés Pedreros</h3>
      <hr className="border border-primary border-2 opacity-50"></hr>
      <h3>Jugadores de la selección Colombia</h3>
      <hr className="border border-primary border-2 opacity-50"></hr>
      <label className="form-label">Ingrese un jugador:</label>
      <input
        type="text"
        value={newItem}
        className="form-control"
        style={{ width: "350px" }}
        onChange={(e) => setNewItem(e.target.value)}
      />
      <button className="btn btn-primary" onClick={handleAddItem}>
        Agregar
      </button>
      <ul className="list-group" style={{ width: "350px" }}>
        {items.map((item, index) => (
          <li className="list-group-item" key={index}>
            {item}
            <button
              className="btn btn-danger"
              onClick={() => handleDeleteItem(index)}
            >
              Eliminar
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Lista;
