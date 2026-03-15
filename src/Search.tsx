import { useState } from "react";

export default function Search() {
    const [filters, setFilters] = useState({
        engine: "",
        body: "",
        minPrice: "",
        maxPrice: ""
    });

    const [result, setResult] = useState<any>(null);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        setFilters({ ...filters, [e.target.name]: e.target.value });
    };

    const search = async () => {
        try {
            const res = await fetch("http://localhost:5000/api/search", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(filters)
            });
            const data = await res.json();
            setResult(data);
        } catch (err) {
            console.error(err);
        }
    };

    return (
        <div>
            <h1>Поиск недооценённых авто</h1>

            <div>
                <label>Тип двигателя:</label>
                <select name="engine" value={filters.engine} onChange={handleChange}>
                    <option value="">Любой</option>
                    <option value="бензин">Бензин</option>
                    <option value="дизель">Дизель</option>
                    <option value="гибрид">Гибрид</option>
                </select>
            </div>

            <div>
                <label>Кузов:</label>
                <select name="body" value={filters.body} onChange={handleChange}>
                    <option value="">Любой</option>
                    <option value="седан">Седан</option>
                    <option value="универсал">Универсал</option>
                    <option value="хэтчбек">Хэтчбек</option>
                    <option value="внедорожник">Внедорожник</option>
                </select>
            </div>

            <div>
                <label>Мин. цена:</label>
                <input type="number" name="minPrice" value={filters.minPrice} onChange={handleChange} />
            </div>

            <div>
                <label>Макс. цена:</label>
                <input type="number" name="maxPrice" value={filters.maxPrice} onChange={handleChange} />
            </div>

            <button onClick={search}>Найти</button>

            {result && (
                <div>
                    <h2>Средняя цена: {result.averagePrice}</h2>
                    {result.undervalued.map((car: any, i: number) => (
                        <div key={i} style={{ border: "1px solid gray", margin: "10px", padding: "10px" }}>
                            <h3>{car.title}</h3>
                            <p>Цена: {car.price}</p>
                            <p>Рынок: {car.marketPrice}</p>
                            <p>Потенциал прибыли: {car.profit}</p>
                            <p>Тип двигателя: {car.engine}</p>
                            <p>Кузов: {car.body}</p>
                            <a href={car.link} target="_blank">открыть объявление</a>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}