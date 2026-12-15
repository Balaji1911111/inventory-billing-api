const express = require('express');
const app = express();
app.use(express.json());

app.get('/hello', (req, res) => {
    res.send('hello');
});

app.use('/categories', require('./routes/categoryRoutes'));
app.use('/products', require('./routes/productRoutes'));

const initDb = require('./initDb');

initDb()
    .then(() => {
        app.listen(3000, () => console.log('Server running on port 3000'));
    })
    .catch((err) => {
        console.error('Database setup failed:', err);
    })