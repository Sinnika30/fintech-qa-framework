'use strict';

const { test } = require('@playwright/test');
const { expect } = require('../../utilities/customExpect');
const UserAPIHelper = require('../../utilities/API/UserAPIHelper');
const { TEST_AUTH_TOKEN } = require('../../data/constants');
const { buildApiUserPayload } = require('../../data/factories');

test.describe('User Management API Suite', () => {
    let apiHelper;

    test.beforeEach(async ({ request }) => {
        apiHelper = new UserAPIHelper(request);
    });

    test('POST /api/users - creates a user and returns the created resource', async () => {
        const payload = buildApiUserPayload({ accountType: 'premium' });

        const response = await apiHelper.createUser(payload, TEST_AUTH_TOKEN);
        await expect(response).toBeSuccessfulApiResponse();
        expect(response.status()).toBe(201);

        const body = await response.json();
        expect(body).toMatchObject(payload);
        expect(body.id).toBeDefined();
    });

    test('GET /api/users/:id - retrieves a previously created user', async () => {
        const payload = buildApiUserPayload({ name: 'Alex Morgan' });
        const created = await apiHelper.createUser(payload, TEST_AUTH_TOKEN);
        const { id } = await created.json();

        const response = await apiHelper.getUser(id, TEST_AUTH_TOKEN);
        expect(response.status()).toBe(200);

        const body = await response.json();
        expect(body.id).toBe(id);
        expect(body.name).toBe('Alex Morgan');
    });

    test('GET /api/users/:id - returns 404 for a user that does not exist', async () => {
        const response = await apiHelper.getUser('nonexistent-id', TEST_AUTH_TOKEN);
        expect(response.status()).toBe(404);
    });

    test('POST /api/users - rejects a payload missing a valid email', async () => {
        const payload = buildApiUserPayload({ email: undefined });

        const response = await apiHelper.createUser(payload, TEST_AUTH_TOKEN);
        expect(response.status()).toBe(400);

        const body = await response.json();
        expect(body.error).toBeDefined();
    });

    test('POST /api/users - rejects requests without an Authorization header', async () => {
        const response = await apiHelper.createUser(buildApiUserPayload());
        expect(response.status()).toBe(401);
    });
});
