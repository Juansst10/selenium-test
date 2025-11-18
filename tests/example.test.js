const { Builder, By, until } = require('selenium-webdriver');

async function exampleTest() {
    let driver = await new Builder().forBrowser('chrome').build();

    try {
        await driver.get('https://example.com');

        let title = await driver.getTitle();
        console.log("Página cargada. Título:", title);

        await driver.wait(until.elementLocated(By.css('h1')), 5000);
        console.log("Elemento H1 encontrado.");

    } finally {
        await driver.quit();
    }
}

exampleTest();
