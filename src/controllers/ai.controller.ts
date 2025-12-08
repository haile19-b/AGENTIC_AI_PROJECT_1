import { askAIText } from "../utils/aiCall"
import { Request,response,Response } from "express"
import { askAIForJson } from "../utils/askAiForJson"
import processUserSaleStatement from "../utils/useToolWith_AI";

    const user_email = `
Hi team, I found a couple of issues.
First, the login button is misaligned on mobile screens (High priority!).
Also, the 'about us' page has a typo in the header, but that's minor.
Lastly, the app crashes when I try to upload a PDF larger than 5MB.
`

const prompt = `Analyze the following email bug report. Extract all reported bugs and structure the information precisely into the provided JSON schema.

For each bug found:
1. Provide a brief 'description'.
2. Assign a 'priority' from the allowed list (High, Medium, Low).
3. Determine the 'category' from the allowed list (Ui, Content, Functionality), inferring the best fit based on the bug description if not explicitly mentioned in the email.

Do not include any extra text outside the JSON object.

Email:
"""
${user_email}
"""`;

const yes = `Return them as a list with priority levels.
please dont include any other text. Just a valid json object .
sample json:
{{
[
  "bug1", "bug2"
  ]
}}`

export const getAiResponse = async(req:Request,res:Response)=>{

    const airesponse = await askAIText(prompt)

    return res.status(200).json({
        airesponse:airesponse.text
    })
}

export const getAIJsonForm = async(req:Request,res:Response)=>{
    const response = await askAIForJson(prompt)
    return res.status(200).json({
        response
    })
}

export const getAIResponseWithTools = async(req:Request,res:Response)=>{
    const {prompt} = req.body;

    if(!prompt){
        return res.status(400).json({
            success:false,
            message:"no prompt provided !"
        })
    }

    try {
        const response = await processUserSaleStatement(prompt)
        return res.status(200).json({
            success:true,
            response
        })
    } catch (error) {
        return error
    }

}