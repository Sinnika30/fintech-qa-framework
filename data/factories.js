'use strict';

const { DEFAULT_PASSWORD } = require('./constants');

function uniqueId() {
    return Date.now().toString().slice(-8);
}

function buildRegistrationForm(overrides = {}) {
    const id = uniqueId();
    return {
        fullName: `Test User ${id}`,
        email: `user.${id}@example.com`,
        password: DEFAULT_PASSWORD,
        role: 'Analyst',
        ...overrides
    };
}

function buildApiUserPayload(overrides = {}) {
    const id = uniqueId();
    return {
        name: `Test User ${id}`,
        email: `user.${id}@example.com`,
        accountType: 'standard',
        ...overrides
    };
}

function buildTransactionPayload(overrides = {}) {
    const id = uniqueId();
    return {
        amount: 100.5,
        type: 'transfer',
        recipientId: `recipient-${id}`,
        ...overrides
    };
}

module.exports = {
    buildRegistrationForm,
    buildApiUserPayload,
    buildTransactionPayload
};
