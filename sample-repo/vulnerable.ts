// FAKE_API_KEY: FAKE_sk-1234567890abcdef
const db_connection = "postgres://user:password@localhost:5432/db";
const debug = true;
// SQL Injection risk
const query = "SELECT * FROM users WHERE id = " + userId;
