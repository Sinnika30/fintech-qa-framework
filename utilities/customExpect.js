'use strict';

const { expect: baseExpect } = require('@playwright/test');

const expect = baseExpect.extend({
    toBeSuccessfulApiResponse(response) {
        const status = response.status();
        const pass = status >= 200 && status < 300;
        return {
            pass,
            message: () => `expected response status ${status} to be in the 2xx success range`
        };
    }
});

module.exports = { expect };
