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

    const res = await pool.query('SELECT COUNT(*) FROM equipos');
    if (parseInt(res.rows[0].count) === 0) {
      await pool.query(`
        INSERT INTO equipos (nombre, puntos, diferencia_goles) VALUES
        ('Millonarios', 34, 12),
        ('Atlético Nacional', 31, 8),
        ('Santa Fe', 29, 5);
      `);
      console.log('Migración: Datos semilla insertados con éxito');
    }

    await pool.end();
  } catch (err) {
    console.error('Migración falló:', err.message);
    process.exit(1);
  }
})();
