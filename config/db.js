const mysql = require("mysql2");

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "h1e2m3a4n5t6",
  database: "auth_test"
});

module.exports = db;