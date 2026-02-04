import dotenv from "dotenv";
import app from "./src/app.js";
dotenv.config();
const port = process.env.PORT || 3000;

app.listen(port, '0.0.0.0', ()=>{
  console.log(`API RODANDO: http://localhost:${port}`);
})
