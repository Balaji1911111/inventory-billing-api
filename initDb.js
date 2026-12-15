require('dotenv').config();
const mysql = require('mysql2/promise');

async function initDb() {
    const dbName = process.env.DB_NAME;

    if (!/^[a-zA-Z0-9_]+$/.test(dbName)) {
        throw new Error('Invalid database name');
    }

    // Connect without a database first, because it may not exist yet
    const connection = await mysql.createConnection({
        host: process.env.DB_HOST,
        user: process.env.DB_USER,
        password: process.env.DB_PASSWORD,
        allowPublicKeyRetrieval: true,
    });

    try {
        await connection.query(
            `CREATE DATABASE IF NOT EXISTS \`${dbName}\``
        );

        await connection.query(`USE \`${dbName}\``);

        await connection.query(`
            CREATE TABLE IF NOT EXISTS categories (
                id INT AUTO_INCREMENT PRIMARY KEY,
                name VARCHAR(100) NOT NULL UNIQUE
            )
        `);

        await connection.query(`
            CREATE TABLE IF NOT EXISTS customers (
            id INT AUTO_INCREMENT PRIMARY KEY,
            name VARCHAR(100) NOT NULL,
            email VARCHAR(100) UNIQUE,
            phone VARCHAR(20)
            )
        `);

        await connection.query(`
            CREATE TABLE IF NOT EXISTS products (
            id INT AUTO_INCREMENT PRIMARY KEY,
            name VARCHAR(100) NOT NULL UNIQUE,
            price DECIMAL(10,2) NOT NULL,
            stock INT NOT NULL DEFAULT 0,
            category_id INT,
            FOREIGN KEY (category_id) REFERENCES categories(id)    
            )
        `);

        await connection.query(`
            CREATE TABLE IF NOT EXISTS sales (
            id INT AUTO_INCREMENT PRIMARY KEY,
            customer_id INT,
            sale_date DATETIME DEFAULT CURRENT_TIMESTAMP,
            total_amount DECIMAL(10,2) NOT NULL DEFAULT 0,
            FOREIGN KEY (customer_id) REFERENCES customers(id)
            )    
        `);

        await connection.query(`
            CREATE TABLE IF NOT EXISTS sale_items (
            id INT AUTO_INCREMENT PRIMARY KEY,
            sale_id INT NOT NULL,
            product_id INT NOT NULL,
            quantity INT NOT NULL,
            unit_price DECIMAL(10,2) NOT NULL,
            FOREIGN KEY (sale_id) REFERENCES sales(id),
            FOREIGN KEY (product_id) REFERENCES products(id)
            )    
        `);

        console.log('Database and tables are ready');

    } finally {
        await connection.end();
    }
}

module.exports = initDb;
