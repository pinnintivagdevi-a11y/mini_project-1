const express = require('express');
const app = express();
const PORT = 5000;

// Middleware: Allows your server to read incoming JSON data in request bodies
app.use(express.json());

// 1. Base Welcome Route
app.get('/', (req, res) => {
    res.send('My local MERN backend server is running perfectly!');
});

// Mock Database Data (Temporary array of items)
let products = [
    { id: 1, name: 'Laptop', price: 999 },
    { id: 2, name: 'Smartphone', price: 499 }
];

// 2. GET API Route - Fetch all items
app.get('/api/products', (req, res) => {
    res.json(products);
});

// 3. POST API Route - Add a new item to our "database"
app.post('/api/products', (req, res) => {
    const newProduct = {
        id: products.length + 1,
        name: req.body.name,
        price: req.body.price
    };
    
    products.push(newProduct);
    res.status(201).json({ message: 'Product added successfully!', product: newProduct });
});

app.listen(PORT, () => {
    console.log(`Server is listening on port ${PORT}`);
});
