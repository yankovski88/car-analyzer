const express = require("express");
const cors = require("cors");

const parseCars = require("./parser");
const analyzeCars = require("./analyzer");

const app = express();

app.use(cors());
app.use(express.json());

app.post("/api/search", async (req,res)=>{

    try{

        const filters = req.body;

        const cars = await parseCars(filters);

        const result = analyzeCars(cars);

        res.json(result);

    }catch(err){

        console.error(err);

        res.status(500).json({error:"server error"});

    }

});

app.listen(5000,()=>{
    console.log("server started");
});