import express from "express"
import mongoose from "mongoose"
import cors from "cors"
import dotenv from "dotenv";
// import employeesRouter from "./route/employeesRoutes.js";
import employeesRouter from "./route/employeesRoutes.js";


dotenv.config();

const PORT = process.env.PORT;
                                                                                        
const app= express();
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use("/", employeesRouter)

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('MongoDB connected'))
  .catch(err => console.log(err));


app.listen(PORT,()=>
console.log(`server running on http://localhost:${PORT}`));