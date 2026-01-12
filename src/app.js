import { config } from "dotenv"
import express from "express"
import router from "./routers/index.js";

config()

const app = express();

app.use(express.json());


app.use(router.userRouter)
app.use(router.fileRouter)


app.listen(process.env.PORT, ()=>console.log(`Server is running on port ${[process.env.PORT]}`))