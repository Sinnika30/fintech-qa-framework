'use strict';

const environments = {
    local: {
        uiBaseURL: 'http://localhost:5000',
        apiBaseURL: 'http://localhost:4000',
        usesMockServers: true,
    },
    staging: {
        uiBaseURL: 'https://app.staging-fintech.com',
        apiBaseURL: 'https://api.staging-fintech.com',
        usesMockServers: false,
    },
    production: {
        uiBaseURL: 'https://app.fintech.com',
        apiBaseURL: 'https://api.fintech.com',
        usesMockServers: false,
    },
};

const envName = process.env.TEST_ENV || 'local';
const environment = environments[envName];

if (!environment) {
    throw new Error(`Unknown TEST_ENV "${envName}". Valid options: ${Object.keys(environments).join(', ')}`);
}

module.exports = { envName, ...environment };
