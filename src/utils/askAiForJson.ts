import zodToJsonSchema from "zod-to-json-schema";
import { genAI } from "../config/genAI"
import { Bugs, bugsSchema } from "../lib/zod";

export const askAIForJson = async(prompt:string):Promise<Bugs>=>{
    const response = await genAI.models.generateContent({
        model:"gemini-2.5-flash",
        contents:prompt,
        config:{
            responseMimeType:"application/json",
            responseJsonSchema:zodToJsonSchema(bugsSchema)
        }
    })

    const  bugReports:Bugs = JSON.parse(response.text!)

    return bugReports
}