import express from "express"
import path from "path"
import {ENV} from "./lib/env.js"

const app = express();

const __dirname = path.resolve()

// ready for deployment
if (ENV.NODE_ENV === "production") {
  app.use(express.static(path.join(__dirname, "../frontend/dist")));

  app.get("/{*any}", (req, res) => {
    res.sendFile(path.join(__dirname, "../frontend", "dist", "index.html"));
  });
}


app.get('/cricket',(req,res)=>{
    res.send( {
        "hello" : "hi 45 its a Rohit Sharma",
        "tamp" : "49i9"
    })
})

app.listen(ENV.PORT, ()=>{
    console.log("hello from the melbourne connecting to port", `${ENV.PORT}`);
})