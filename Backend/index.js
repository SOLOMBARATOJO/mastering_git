const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const itemsRoutes = require('./routes/items');
const PORT = 5000;


const app = express();
app.use(cors());
app.use(bodyParser.json());

app.use('/api/items', itemsRoutes);

app.listen(PORT, () => {
    console.log(`Backend démarré sur http://localhost:${PORT}`);
  });
  