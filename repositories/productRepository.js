const pool = require('../db');

async function findAll() {
    try {
        const [rows] = await pool.execute(
            'SELECT * FROM products'
        );

        return rows;

    } catch (error) {
        console.error('Error fetching products:', error.message);
        throw error;
    }
}

async function findById(id) {
    try {
        const [rows] = await pool.execute(
            'SELECT * FROM products WHERE id = ? LIMIT 1', [id]
        );

        return rows[0];

    } catch (error) {
        console.error('Error Undefined product id', error.message);
        throw error;
    }
}

async function create({name, price, stock, category_id}) {
    try {
        const [result] = await pool.execute(
            'INSERT INTO products (name, price, stock, category_id) VALUES (?, ?, ?, ?)', [name, price, stock, category_id]
        );

        return {
            id: result.insertId,
            name,
            price,
            stock,
            category_id
        };

    } catch (error) {
        console.error('Error creating product:', error.message);
        throw error;
    }
}

module.exports = { findAll, findById, create };