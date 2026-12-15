const productService = require('../services/productService');

async function getProducts(req, res) {
    try {
        const products = await productService.getAll();
        res.json(products);
    } catch (err) {
        console.error('Error fetching products:', err);
        res.status(500).json({error: 'Internal server error'});
    }
}

async function getProduct(req, res) {
    try {
        const product = await productService.findById(req.params.id);
        res.json(product);
    } catch (err) {
        if (err.message === 'Product not found') {
            return res.status(404).json({ error: err.message });
        }
        console.error('Error fetching product:', err);
        res.status(500).json({error: 'Internal server error'});
    }
}

async function addProduct(req, res) {
    try {
        const product = await productService.add(req.body ?? {});
        res.status(201).json(product);
    } catch (err) {
        console.error('Error adding product:', err);
        res.status(400).json({ error: err.message });
    }
}

module.exports = {getProducts, getProduct, addProduct};