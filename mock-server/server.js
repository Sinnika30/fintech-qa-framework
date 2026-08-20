'use strict';

const express = require('express');

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const users = new Map();
const transactionsByUser = new Map();
let nextUserId = 1;
let nextTransactionId = 1;

const app = express();
app.use(express.json());

app.use((req, res, next) => {
    if (!req.headers.authorization) {
        return res.status(401).json({ error: 'Missing Authorization header' });
    }
    next();
});

app.post('/api/users', (req, res) => {
    const { name, email, accountType } = req.body;
    if (!name || !email || !EMAIL_PATTERN.test(email)) {
        return res.status(400).json({ error: 'name and a valid email are required' });
    }

    const id = String(nextUserId++);
    const user = { id, name, email, accountType: accountType || 'standard' };
    users.set(id, user);
    res.status(201).json(user);
});

app.get('/api/users/:id', (req, res) => {
    const user = users.get(req.params.id);
    if (!user) {
        return res.status(404).json({ error: 'User not found' });
    }
    res.json(user);
});

app.post('/api/transactions', (req, res) => {
    const { userId, amount, type, recipientId } = req.body;
    if (!userId || typeof amount !== 'number' || amount <= 0 || !type || !recipientId) {
        return res.status(400).json({ error: 'userId, a positive amount, type and recipientId are required' });
    }
    if (!users.has(userId)) {
        return res.status(404).json({ error: 'userId does not exist' });
    }

    const id = String(nextTransactionId++);
    const transaction = { id, userId, amount, type, recipientId, status: 'COMPLETED' };
    if (!transactionsByUser.has(userId)) transactionsByUser.set(userId, []);
    transactionsByUser.get(userId).push(transaction);
    res.status(201).json(transaction);
});

app.get('/api/transactions/:userId', (req, res) => {
    res.json(transactionsByUser.get(req.params.userId) || []);
});

const port = process.env.MOCK_API_PORT || 4000;
app.listen(port, () => {
    console.log(`Mock API server listening on port ${port}`);
});
