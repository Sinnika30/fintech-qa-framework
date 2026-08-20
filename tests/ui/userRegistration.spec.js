'use strict';

const { test, expect } = require('@playwright/test');
const RegistrationPage = require('../../pageObjects/RegistrationPage');
const Util = require('../../utilities/ui/uiUtil');
const { buildRegistrationForm } = require('../../data/factories');
const path = require('path');

const REGISTER_PAGE_PATH = path.join(__dirname, '../../mock-frontend/register.html');

test.describe('User Registration UI Suite', () => {
    let registrationPage;
    let uiUtil;

    test.beforeEach(async ({ page }) => {
        registrationPage = new RegistrationPage(page);
        uiUtil = new Util(page);

        await uiUtil.mockPage('**/register', REGISTER_PAGE_PATH);
        await registrationPage.navigateTo('/register');
    });

    test('should successfully submit user registration form', async ({ page }) => {
        await uiUtil.mockAPIResponse('**/api/users', {
            status: 'success',
            userId: 'usr_9982',
            message: 'User created successfully'
        }, 201);

        const testData = buildRegistrationForm();

        await registrationPage.registerUser(testData);
        await uiUtil.debounceDom();

        const successMessage = page.locator(registrationPage.selector.successAlert);
        await expect(successMessage).toBeVisible();
        await expect(successMessage).toContainText('User created successfully');
    });

    test('should display an error message when registration fails', async ({ page }) => {
        await uiUtil.mockAPIResponse('**/api/users', {
            error: 'Email already exists'
        }, 400);

        const testData = buildRegistrationForm();

        await registrationPage.registerUser(testData);
        await uiUtil.debounceDom();

        const errorMessage = page.locator(registrationPage.selector.errorAlert);
        await expect(errorMessage).toBeVisible();
        await expect(errorMessage).toContainText('Email already exists');
    });
});