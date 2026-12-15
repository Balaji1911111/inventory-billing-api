const categoryService = require('../services/categoryService');

async function getCategories(req, res) {
    try {
        const categories = await categoryService.getAll();
        res.json(categories);
    } catch (err) {
        console.error('Error fetching categories:', err);
        res.status(500).json({ error: 'Internal server error'});
    }
}

async function addCategory(req, res) {
    try {
        const category = await categoryService.add(req.body?.name);
        res.status(201).json(category);
    } catch (err) {
        console.error('Error adding category:', err);
        res.status(400).json({ error: err.message});
    }
}

module.exports = {getCategories, addCategory};