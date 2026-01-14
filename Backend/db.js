const mysql = require('mysql2');

const db = mysql.createConnection({
  host: 'localhost',
  user: 'appuser',
  password: 'apppassword',
  database: 'mini_project'
});

db.connect(err => {
  if (err) {
    console.error('Erreur MySQL:', err);
  } else {
    console.log('✅ Connecté à MySQL');
  }
});

module.exports = db;
