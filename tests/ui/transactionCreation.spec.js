'use strict';

const { test, expect } = require('@playwright/test');
const TransactionPage = require('../../pageObjects/TransactionPage');
const Util = require('../../utilities/ui/uiUtil');
const { buildTransactionPayload } = require('../../data/factories');
const path = require('path');

const TRANSACTIONS_PAGE_PATH = path.join(__dirname, '../../mock-frontend/transactions.html');

test.describe('Transaction Creation UI Suite', () => {
    let transactionPage;
    let uiUtil;

    test.beforeEach(async ({ page }) => {
        transactionPage = new TransactionPage(page);
        uiUtil = new Util(page);

        await uiUtil.mockPage('**/transactions', TRANSACTIONS_PAGE_PATH);
        await uiUtil.mockAPIResponse('**/api/transactions*', []);
        await transactionPage.navigateTo('/transactions');
    });

    test('should create a transaction and show a success message', async ({ page }) => {
        await uiUtil.mockAPIResponse('**/api/transactions', { id: 'tx_501', status: 'COMPLETED' }, 201);

        await transactionPage.createTransaction(buildTransactionPayload({ amount: 250.0 }));
        await uiUtil.debounceDom();

        const successMessage = page.locator(transactionPage.selector.successAlert);
        await expect(successMessage).toBeVisible();
        await expect(successMessage).toContainText('Transaction created successfully');
    });

    test('should display an error message when transaction creation fails', async ({ page }) => {
        await uiUtil.mockAPIResponse('**/api/transactions', { error: 'Insufficient funds' }, 400);

        await transactionPage.createTransaction(buildTransactionPayload({ amount: 999999 }));
        await uiUtil.debounceDom();

        const errorMessage = page.locator(transactionPage.selector.errorAlert);
        await expect(errorMessage).toBeVisible();
        await expect(errorMessage).toContainText('Insufficient funds');
    });
});
