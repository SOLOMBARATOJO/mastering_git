import React, { useState } from "react";
import ItemForm from "./ItemForm";
import ItemList from "./ItemList";

function App() {
  const [refresh, setRefresh] = useState(false);

  return (
    <div>
      <h1>Mini Projet Items</h1>
      <ItemForm onItemAdded={() => setRefresh(!refresh)} />
      <ItemList key={refresh} />
    </div>
  );
}

export default App;
