// injection_sql_bad.js
import sqlite3 from "sqlite3";
const db = new sqlite3.Database(":memory:");

export function findUserByEmailBad(email) {
  // injection via concaténation
  const sql = "SELECT * FROM users WHERE email = '" + email + "'";
  return new Promise((resolve, reject) => {
    db.all(sql, (err, rows) => (err ? reject(err) : resolve(rows)));
  });
}