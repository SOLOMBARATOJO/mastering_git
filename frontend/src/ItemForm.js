import React, { useState } from "react";
import { addItem } from "./api";

const ItemForm = ({ onItemAdded }) => {
  const [name, setName] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name) return;
    const result = await addItem({ name });
    console.log(result);
    setName("");
    onItemAdded(); // pour rafraîchir la liste
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Nom de l'item"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <button type="submit">Ajouter</button>
    </form>
  );
};

export default ItemForm;
