import express from "express"

const app = express();
const PORT = process.env.PORT || 5000

app.get("/",(req,res)=>{
    res.status(200).json({
        success:true,
        message:"server is running success fully !"
    })
})

app.listen(PORT,()=>{
    console.log(`server is runnig on http://localhost:${PORT}`)
})