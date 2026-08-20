'use strict';

class RegistrationPage {
    constructor(page) {
        this.page = page;
        this.selector = {
            inputByName: 'input[name="@@value@@"]',
            selectByName: 'select[name="@@value@@"]',
            submitButton: 'button[type="submit"]',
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

    getSelectByName(name) {
        return this.page.locator(this.selector.selectByName.replace('@@value@@', name));
    }

    async registerUser(userData) {
        await this.getInputByName('fullName').fill(userData.fullName);
        await this.getInputByName('email').fill(userData.email);
        await this.getInputByName('password').fill(userData.password);
        if (userData.role) {
            await this.getSelectByName('role').selectOption(userData.role);
        }
        await this.page.locator(this.selector.submitButton).click();
    }
}

module.exports = RegistrationPage;
