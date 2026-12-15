const pool = require('../db');

async function findAll() {
    try {
        const [rows] = await pool.execute(
            'SELECT * FROM categories'
        );

        return rows;

    } catch (error) {
        console.error('Error fetching categories:', error.message);
        throw error;
    }
}

async function create(name) {
    try {
        const [result] = await pool.execute(
            'INSERT INTO categories (name) VALUES (?)', [name]
        );

        return {
            id: result.insertId,
            name
        };

    } catch (error) {
        console.error('Error creating category:', error.message);
        throw error;
    }
}

module.exports = { findAll, create };