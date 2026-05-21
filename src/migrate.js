const pool = require('./config/db');

(async () => {
  try {
    await pool.query(`
      CREATE TABLE IF NOT EXISTS equipos (
        id SERIAL PRIMARY KEY,
        nombre VARCHAR(50) NOT NULL,
        puntos INT DEFAULT 0,
        diferencia_goles INT DEFAULT 0
      );
    `);
    console.log('Migración: tabla equipos lista');
    await pool.end();
  } catch (err) {
    console.error('Migración falló:', err.message);
    process.exit(1);
  }
})();
