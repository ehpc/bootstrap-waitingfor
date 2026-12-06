'use strict';

const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const { chromium } = require('playwright');

async function main() {
    const root = path.resolve(__dirname, '..');
    const server = http.createServer((req, res) => {
        const filename = path.resolve(root, '.' + decodeURIComponent(new URL(req.url, 'http://localhost').pathname));
        if (!filename.startsWith(root + path.sep)) {
            res.writeHead(403).end();
            return;
        }
        fs.readFile(filename, (err, data) => {
            if (err) {
                res.writeHead(404).end();
                return;
            }
            const type = { '.css': 'text/css', '.html': 'text/html', '.js': 'text/javascript' }[path.extname(filename)];
            if (type) res.setHeader('Content-Type', type);
            res.end(data);
        });
    });
    await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
    let browser;
    try {
        browser = await chromium.launch({ headless: true });
        const page = await browser.newPage();
        page.on('pageerror', err => console.error(err));
        await page.goto('http://127.0.0.1:' + server.address().port + '/test/run.html');
        await page.waitForFunction(() => window.browserTestRunner && window.browserTestRunner.stats.end, null, { timeout: 30000 });
        const stats = await page.evaluate(() => window.browserTestRunner.stats);
        console.log('Browser suite:', stats);
        if (stats.tests !== 8 || stats.passes !== 8 || stats.failures !== 0 || stats.pending !== 0) {
            const failures = await page.evaluate(() => Array.from(document.querySelectorAll('#mocha .test.fail'), el => el.innerText));
            console.error('Browser failures:', failures);
            throw new Error('Browser suite did not pass all existing tests');
        }
    } finally {
        if (browser) await browser.close();
        await new Promise(resolve => server.close(resolve));
    }
}

main().catch(err => {
    console.error(err);
    process.exitCode = 1;
});
