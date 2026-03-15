const puppeteer = require("puppeteer");

async function parseCars(filters) {

    const browser = await puppeteer.launch({
        headless: true
    });

    const page = await browser.newPage();

    let cars = [];

    const pagesToParse = 5;

    for (let i = 1; i <= pagesToParse; i++) {

        const url = `https://cars.av.by/filter?page=${i}`;

        await page.goto(url, { waitUntil: "networkidle2" });

        const pageCars = await page.evaluate(() => {

            const result = [];

            const items = document.querySelectorAll("article");

            items.forEach(el => {

                const title = el.querySelector("h3")?.innerText || "";

                const priceText =
                    el.querySelector("[class*='price']")?.innerText || "";

                const price = Number(priceText.replace(/\D/g, ""));

                const description = el.innerText;

                const link =
                    el.querySelector("a")?.href || "";

                result.push({
                    title,
                    price,
                    description,
                    link,
                    date: new Date().toISOString()
                });

            });

            return result;

        });

        cars = [...cars, ...pageCars];

    }

    await browser.close();

    return cars;

}

module.exports = parseCars;