'use strict';

const { test, expect } = require('@playwright/test');
const TransactionPage = require('../../pageObjects/TransactionPage');
const Util = require('../../utilities/ui/uiUtil');
const path = require('path');

const TRANSACTIONS_PAGE_PATH = path.join(__dirname, '../../mock-frontend/transactions.html');

test.describe('Transaction Grid UI Suite', () => {
    let transactionPage;
    let uiUtil;

    test.beforeEach(async ({ page }) => {
        transactionPage = new TransactionPage(page);
        uiUtil = new Util(page);

        await uiUtil.mockPage('**/transactions', TRANSACTIONS_PAGE_PATH);

        await uiUtil.mockAPIResponse('**/api/transactions*', [
            { id: 'tx_101', amount: 250.00, status: 'COMPLETED', merchant: 'Tech Supplies' },
            { id: 'tx_102', amount: 1200.50, status: 'PENDING', merchant: 'Cloud Hosting' }
        ]);

        await transactionPage.navigateTo('/transactions');
    });

    test('should display mocked transaction records correctly', async ({ page }) => {
        await uiUtil.debounceDom();
        await expect(page.locator(transactionPage.selector.transactionRows)).toHaveCount(2);
    });
});