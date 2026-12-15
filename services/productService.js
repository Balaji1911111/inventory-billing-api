const productRepository = require('../repositories/productRepository');

async function getAll() {
    return productRepository.findAll();
}

async function findById(id) {
    if (!id) {
        throw new Error('Product Id is required');
    }
    const product = await productRepository.findById(id);
    if (!product) {
        throw new Error('Product not found');
    }
    return product;
}

async function add({ name, price, stock = 0, category_id = null }) {
    if (!name || !name.trim()) {
        throw new Error('Product name is required');
    }
    if (typeof price !== 'number' || Number.isNaN(price) || price <= 0) {
        throw new Error('Product price must be a number greater than 0');
    }
    if (!Number.isInteger(stock) || stock < 0) {
        throw new Error('Product must be a whole number and not negative');
    }
    try {
        return await productRepository.create({name: name.trim(), price, stock, category_id});
    } catch (err) {
        if (err.code == 'ER_NO_REFERENCED_ROW_2') {
            throw new Error('Category does not exist');
        }
        throw err;
    }
}

module.exports = {getAll, findById, add};