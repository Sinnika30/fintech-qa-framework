'use strict';

class TransactionPage {
    constructor(page) {
        this.page = page;
        this.selector = {
            inputByName: 'input[name="@@value@@"]',
            createButton: '#createTransactionForm button[type="submit"]',
            transactionRows: 'table.transactions-grid tbody tr',
            successAlert: '.success-alert',
            errorAlert: '.error-alert'
        };
    }

    async navigateTo(path) {
        await this.page.goto(path);
    }

    getInputByName(name) {
        return this.page.locator(this.selector.inputByName.replace('@@value@@', name));
    }

    async createTransaction(transactionData) {
        await this.getInputByName('amount').fill(String(transactionData.amount));
        await this.getInputByName('type').fill(transactionData.type);
        await this.getInputByName('recipientId').fill(transactionData.recipientId);
        await this.page.locator(this.selector.createButton).click();
    }
}

module.exports = TransactionPage;
