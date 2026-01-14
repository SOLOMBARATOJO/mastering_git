const express = require('express');
const router = express.Router();
const db = require('../db');

// GET
router.get('/', (req, res) => {
  db.query('SELECT * FROM items', (err, results) => {
    if (err) return res.status(500).json(err);
    res.json(results);
  });
});

// POST
router.post('/', (req, res) => {
  const { name } = req.body;
  db.query('INSERT INTO items (name) VALUES (?)', [name], err => {
    if (err) return res.status(500).json(err);
    res.json({ message: 'Ajouté' });
  });
});

// PUT
router.put('/:id', (req, res) => {
  const { name } = req.body;
  db.query(
    'UPDATE items SET name=? WHERE id=?',
    [name, req.params.id],
    err => {
      if (err) return res.status(500).json(err);
      res.json({ message: 'Modifié' });
    }
  );
});

// DELETE
router.delete('/:id', (req, res) => {
  db.query('DELETE FROM items WHERE id=?', [req.params.id], err => {
    if (err) return res.status(500).json(err);
    res.json({ message: 'Supprimé' });
  });
});

module.exports = router;
