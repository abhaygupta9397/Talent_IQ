import express from "express"
import {ENV} from "./lib/env.js"

const app = express();


app.get('/',(req,res)=>{
    res.send( {
        "hello" : "hi 45 its a Rohit Sharma",
        "tamp" : "49i9"
    })
})

app.listen(ENV.PORT, ()=>{
    console.log("hello from the melbourne connecting to port", `${ENV.PORT}`);
})