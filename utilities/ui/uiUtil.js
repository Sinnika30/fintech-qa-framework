'use strict';

class Util {
    constructor(page) {
        this.page = page;
    }

    async debounceDom(pollDelay = 100, stableDelay = 1000, timeout = 10000) {
        const startTime = Date.now();
        let previousHTML = '';
        let stableSince = Date.now();

        while (Date.now() - startTime < timeout) {
            const currentHTML = await this.page.locator('body').innerHTML();

            if (currentHTML !== previousHTML) {
                previousHTML = currentHTML;
                stableSince = Date.now();
            } else {
                if (Date.now() - stableSince >= stableDelay) {
                    return;
                }
            }
            await this.page.waitForTimeout(pollDelay);
        }
    }

    async mockAPIResponse(urlPattern, mockData, status = 200) {
        await this.page.route(urlPattern, async (route) => {
            await route.fulfill({
                status: status,
                contentType: 'application/json',
                body: JSON.stringify(mockData)
            });
        });
    }

    async mockPage(urlPattern, htmlFilePath) {
        await this.page.route(urlPattern, async (route) => {
            await route.fulfill({ path: htmlFilePath });
        });
    }
}

module.exports = Util;
