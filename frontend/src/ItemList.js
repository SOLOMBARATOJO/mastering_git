import React, { useEffect, useState } from "react";
import { getItems, deleteItem } from "./api";

const ItemList = () => {
  const [items, setItems] = useState([]);

  const fetchItems = async () => {
    const data = await getItems();
    setItems(data);
  };

  useEffect(() => {
    fetchItems();
  }, []);

  const handleDelete = async (id) => {
    await deleteItem(id);
    fetchItems();
  };

  return (
    <ul>
      {items.map((item) => (
        <li key={item.id}>
          {item.name} <button onClick={() => handleDelete(item.id)}>Supprimer</button>
        </li>
      ))}
    </ul>
  );
};

export default ItemList;
