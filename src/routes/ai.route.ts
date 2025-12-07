import { Router } from "express";
import { getAIJsonForm, getAiResponse } from "../controllers/ai.controller";

const aiRoute:Router = Router()

aiRoute.get("/plaintext",getAiResponse)
aiRoute.get("/json",getAIJsonForm)

export default aiRoute