import express from "express"
import aiRoute from "./routes/ai.route";
import dotev from "dotenv"

dotev.config();

const app = express();
const PORT = process.env.PORT || 5000

app.use(express.json())

app.get("/",(req,res)=>{
    res.status(200).json({
        success:true,
        message:"server is running success fully !"
    })
})

app.use("/ai",aiRoute)

app.listen(PORT,()=>{
    console.log(`server is runnig on http://localhost:${PORT}`)
})