const categoryRepository = require('../repositories/categoryRepository');

async function getAll() {
    return categoryRepository.findAll();
}

async function add(name) {
    if(!name || !name.trim()) {
        throw new Error('Category name is required');
    }
    try {
        return await categoryRepository.create(name.trim());
    } catch (err) {
        if (err.code === 'ER_DUP_ENTRY') {
            throw new Error('Category already exists');
        }
        throw err;
    }
}

module.exports = {getAll, add };