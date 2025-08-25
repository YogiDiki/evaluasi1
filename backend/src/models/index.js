const { Sequelize } = require('sequelize');
require('dotenv').config();

const database = process.env.DB_NAME || 'evaluations_db';
const username = process.env.DB_USER || 'postgres';
const password = process.env.DB_PASSWORD || 'postgres';
const host = process.env.DB_HOST || 'localhost';
const port = process.env.DB_PORT || 5432;

const sequelize = new Sequelize(database, username, password, {
  host,
  port,
  dialect: 'postgres',
  logging: false,
});

const Evaluation = require('./evaluation')(sequelize);

module.exports = {
  sequelize,
  Evaluation,
};


