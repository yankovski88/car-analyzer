import {useState} from "react";

export default function Search(){

    const [result,setResult] = useState<any>(null);

    const search = async ()=>{

        const res = await fetch(
            "http://localhost:5000/api/search",
            {
                method:"POST",
                headers:{
                    "Content-Type":"application/json"
                },
                body:JSON.stringify({})
            }
        );

        const data = await res.json();

        console.log(data);

        setResult(data);

    };

    return(

        <div>

            <h1>Поиск недооценённых авто</h1>

            <button onClick={search}>
                Найти машины
            </button>

            {result && (

                <div>

                    <h2>
                        Средняя цена: {result.averagePrice}
                    </h2>

                    {result.undervalued.map((car:any,i:number)=>(

                        <div key={i}
                             style={{
                                 border:"1px solid gray",
                                 margin:"10px",
                                 padding:"10px"
                             }}>

                            <h3>{car.title}</h3>

                            <p>
                                Цена: {car.price}
                            </p>

                            <p>
                                Рынок: {car.marketPrice}
                            </p>

                            <p>
                                Потенциал прибыли:
                                {car.profit}
                            </p>

                            <a
                                href={car.link}
                                target="_blank"
                            >
                                открыть объявление
                            </a>

                        </div>

                    ))}

                </div>

            )}

        </div>

    );

}