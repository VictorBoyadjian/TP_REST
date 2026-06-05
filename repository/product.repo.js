const pool = require('../db');

async function findAll() {
  const [rows] = await pool.query(`SELECT * FROM products`);
  return rows;
}

async function findById(id) {
  const [rows] = await pool.query(`SELECT * FROM products WHERE id = ?`, [id]);
  return rows[0] || null;
}

async function create(product) {
  const { description, price, quantity } = product;
  const [result] = await pool.query(
    `INSERT INTO products (description, price, quantity) VALUES (?, ?, ?)`,
    [description, price, quantity]  
  );
  return { id: result.insertId, description, price, quantity, createdAt: new Date() };
}

async function update(id, product) {
  const { description, price, quantity } = product;
  const [result] = await pool.query(
    `UPDATE products SET description = ?, price = ?, quantity = ? WHERE id = ?`,
    [description, price, quantity, id]
  );
  return result.affectedRows > 0;
}

async function remove(id) {
  const [result] = await pool.query(`DELETE FROM products WHERE id = ?`, [id]);
  return result.affectedRows > 0;
}

module.exports = { findAll, findById, create, update, remove };
