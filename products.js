const express = require('express');
const app = express();

app.use(express.json());

let products = [{ id: 1, name: "Desktop", price: 45000 }];

// Logging middleware
const logger = (req, res, next) => {
    console.log("Middleware called");
    console.log(`Api Info : ${req.method} ${req.originalUrl}`);
    next();
};

// Validation middleware
const validateProduct = (req, res, next) => {
    if (req.method === 'POST') {
        const { name, price } = req.body;
        if (!name || !price) {
            return res.status(400).json({ message: "Name and price are required" });
        }
    }
    next();
};

app.use(logger);

app.get('/products', (req, res) => {
    res.json(products);
});

app.post('/products', validateProduct, (req, res) => {
    const newProduct = { id: products.length + 1, ...req.body };
    products.push(newProduct);
    res.status(201).json(newProduct);
});

app.listen(3010, () => console.log('Server running on port 3010'));