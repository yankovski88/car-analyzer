const analyzed = undervalued.map(car => ({
    ...car,
    marketPrice: Math.round(avg),
    profit: Math.round(avg - car.price),
    liquidityScore: Math.random() * 10,
    urgent: /срочно|торг|уезжаю/i.test(car.description)
}));