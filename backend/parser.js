const puppeteer = require("puppeteer");

async function parseCars(filters) {
    const browser = await puppeteer.launch({ headless: true });
    const page = await browser.newPage();

    let cars = [];
    const pagesToParse = 5;

    for (let i = 1; i <= pagesToParse; i++) {
        const url = `https://cars.av.by/filter?page=${i}`;
        await page.goto(url, { waitUntil: "networkidle2" });

        const pageCars = await page.evaluate(() => {
            const result = [];
            document.querySelectorAll("article").forEach(el => {
                const title = el.querySelector("h3")?.innerText || "";
                const priceText = el.querySelector("[class*='price']")?.innerText || "";
                const price = Number(priceText.replace(/\D/g, ""));

                const desc = el.innerText.toLowerCase();

                let engine = "";
                if (desc.includes("бензин")) engine = "бензин";
                else if (desc.includes("дизель")) engine = "дизель";
                else if (desc.includes("гибрид")) engine = "гибрид";

                let body = "";
                if (desc.includes("седан")) body = "седан";
                else if (desc.includes("универсал")) body = "универсал";
                else if (desc.includes("хэтчбек")) body = "хэтчбек";
                else if (desc.includes("внедорожник")) body = "внедорожник";

                const link = el.querySelector("a")?.href || "";

                result.push({ title, price, description: desc, engine, body, link });
            });
            return result;
        });

        cars = [...cars, ...pageCars];
    }

    await browser.close();

    // фильтры
    if (filters.engine) cars = cars.filter(c => c.engine === filters.engine);
    if (filters.body) cars = cars.filter(c => c.body === filters.body);
    if (filters.minPrice) cars = cars.filter(c => c.price >= Number(filters.minPrice));
    if (filters.maxPrice) cars = cars.filter(c => c.price <= Number(filters.maxPrice));

    return cars;
}

module.exports = parseCars;