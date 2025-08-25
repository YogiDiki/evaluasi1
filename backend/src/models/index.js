const { Sequelize } = require('sequelize');
require('dotenv').config();

// Prefer SQLite when no DB envs are provided (useful for CI/local without Postgres)
let sequelize;

const useSqlite = (process.env.DB_DIALECT === 'sqlite') || (!process.env.DB_HOST && !process.env.DB_NAME);

if (useSqlite) {
  sequelize = new Sequelize({
    dialect: 'sqlite',
    storage: process.env.SQLITE_STORAGE || ':memory:',
    logging: false,
  });
} else {
  const database = process.env.DB_NAME || 'evaluations_db';
  const username = process.env.DB_USER || 'postgres';
  const password = process.env.DB_PASSWORD || 'postgres';
  const host = process.env.DB_HOST;
  const port = Number(process.env.DB_PORT) || 5432;

  sequelize = new Sequelize(database, username, password, {
    host,
    port,
    dialect: 'postgres',
    logging: false,
  });
}

const Evaluation = require('./evaluation')(sequelize);

module.exports = {
  sequelize,
  Evaluation,
};


