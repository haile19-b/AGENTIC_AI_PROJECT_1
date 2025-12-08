import { Router } from "express";
import { getAIJsonForm, getAiResponse, getAIResponseWithTools } from "../controllers/ai.controller";

const aiRoute:Router = Router()

aiRoute.get("/plaintext",getAiResponse)
aiRoute.get("/json",getAIJsonForm)
aiRoute.post("/tool",getAIResponseWithTools)

export default aiRoute