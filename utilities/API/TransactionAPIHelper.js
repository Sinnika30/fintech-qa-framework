'use strict';

class TransactionAPIHelper {
    constructor(request) {
        this.request = request;
    }

    async createTransaction(payload, token) {
        const response = await this.request.post('/api/transactions', {
            data: payload,
            headers: token ? { Authorization: `Bearer ${token}` } : {}
        });
        console.log(`[API] POST /api/transactions -> ${response.status()}`);
        return response;
    }

    async getUserTransactions(userId, token) {
        const response = await this.request.get(`/api/transactions/${userId}`, {
            headers: token ? { Authorization: `Bearer ${token}` } : {}
        });
        console.log(`[API] GET /api/transactions/${userId} -> ${response.status()}`);
        return response;
    }
}

module.exports = TransactionAPIHelper;
