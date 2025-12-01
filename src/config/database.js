const { Sequelize } = require("sequelize");

const sequelize = new Sequelize({
  dialect: "mariadb",
  host: process.env.DB_HOST || "localhost",
  username: process.env.DB_USERNAME || "root", // replace with your database actual username
  password: process.env.DB_PASSWORD || "password", // replace with your database actual password
  database: process.env.DB_NAME || "expenses_db",
});

module.exports = sequelize;
