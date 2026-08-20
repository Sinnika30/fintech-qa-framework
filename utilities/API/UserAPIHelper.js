'use strict';

class UserAPIHelper {
    constructor(request) {
        this.request = request;
    }

    async createUser(payload, token) {
        const response = await this.request.post('/api/users', {
            data: payload,
            headers: token ? { Authorization: `Bearer ${token}` } : {}
        });
        console.log(`[API] POST /api/users -> ${response.status()}`);
        return response;
    }

    async getUser(id, token) {
        const response = await this.request.get(`/api/users/${id}`, {
            headers: token ? { Authorization: `Bearer ${token}` } : {}
        });
        console.log(`[API] GET /api/users/${id} -> ${response.status()}`);
        return response;
    }
}

module.exports = UserAPIHelper;
