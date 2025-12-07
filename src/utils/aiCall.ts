import { genAI } from "../config/genAI";

export const askAIText = async(prompt:string)=>{
    const response = await genAI.models.generateContent({
        model:"gemini-2.5-flash",
        contents:prompt
    })

    return response
}