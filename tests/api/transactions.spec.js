'use strict';

const { test } = require('@playwright/test');
const { expect } = require('../../utilities/customExpect');
const UserAPIHelper = require('../../utilities/API/UserAPIHelper');
const TransactionAPIHelper = require('../../utilities/API/TransactionAPIHelper');
const { TEST_AUTH_TOKEN } = require('../../data/constants');
const { buildApiUserPayload, buildTransactionPayload } = require('../../data/factories');

test.describe('Transaction API Suite', () => {
    let transactionApiHelper;
    let userId;

    test.beforeEach(async ({ request }) => {
        const userApiHelper = new UserAPIHelper(request);
        transactionApiHelper = new TransactionAPIHelper(request);

        const userResponse = await userApiHelper.createUser(
            buildApiUserPayload({ accountType: 'premium' }),
            TEST_AUTH_TOKEN
        );
        ({ id: userId } = await userResponse.json());
    });

    test('POST /api/transactions - creates a transaction and it appears in the user history', async () => {
        const payload = buildTransactionPayload({ userId });

        const createResponse = await transactionApiHelper.createTransaction(payload, TEST_AUTH_TOKEN);
        await expect(createResponse).toBeSuccessfulApiResponse();

        const historyResponse = await transactionApiHelper.getUserTransactions(userId, TEST_AUTH_TOKEN);
        expect(historyResponse.status()).toBe(200);

        const history = await historyResponse.json();
        expect(history).toHaveLength(1);
        expect(history[0]).toMatchObject(payload);
    });

    test('POST /api/transactions - rejects a non-positive amount', async () => {
        const response = await transactionApiHelper.createTransaction(
            buildTransactionPayload({ userId, amount: -50 }),
            TEST_AUTH_TOKEN
        );
        expect(response.status()).toBe(400);
    });

    test('POST /api/transactions - returns 404 for an unknown userId', async () => {
        const response = await transactionApiHelper.createTransaction(
            buildTransactionPayload({ userId: 'unknown-user' }),
            TEST_AUTH_TOKEN
        );
        expect(response.status()).toBe(404);
    });

    test('GET /api/transactions/:userId - rejects requests without an Authorization header', async () => {
        const response = await transactionApiHelper.getUserTransactions(userId);
        expect(response.status()).toBe(401);
    });
});
