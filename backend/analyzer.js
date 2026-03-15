function analyzeCars(cars) {

    const validCars = cars.filter(c => c.price > 0);

    const avg =
        validCars.reduce((a,b)=>a+b.price,0) /
        validCars.length;

    const undervalued = validCars.filter(
        car => car.price < avg * 0.8
    );

    const analyzed = undervalued.map(car => {

        const liquidityScore =
            Math.random() * 10;

        const urgency =
            /срочно|торг|уезжаю/i.test(car.description);

        return {
            ...car,
            marketPrice: Math.round(avg),
            profit: Math.round(avg - car.price),
            liquidityScore,
            urgent: urgency
        };

    });

    return {
        totalCars: cars.length,
        averagePrice: Math.round(avg),
        undervalued: analyzed
    };

}

module.exports = analyzeCars;