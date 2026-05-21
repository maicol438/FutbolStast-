const { Pool } = require('pg');
require('dotenv').config();

// ✅ ERROR 1 CORREGIDO: El fallback ahora apunta a 'db_futbol' (nombre del servicio Docker).
// En tests locales se usa DATABASE_URL inyectada desde .env o el entorno de CI.
const connectionString =
  process.env.DATABASE_URL ||
  'postgresql://postgres:password123@db_futbol:5432/futbol_db';

const pool = new Pool({
  connectionString,
  ssl: process.env.DB_SSL === 'true'
    ? { rejectUnauthorized: false }
    : false,
});

pool.on('connect', () => {
  console.log('⚡ Conexión exitosa a la base de datos PostgreSQL');
});

pool.on('error', (err) => {
  console.error('❌ Error inesperado en el pool de Postgres', err);
});

module.exports = pool;
