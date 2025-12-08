import { genAI } from "../config/genAI";
import { databaseSave, databaseSaveSchema } from "../lib/ToolsFor_AI";

const MODEL_NAME = 'gemini-2.5-flash';

async function processUserSaleStatement(userStatement: string) {
    const config = {
      tools: [{
        functionDeclarations: [databaseSaveSchema]
      }]
    };

    const contents: any[] = [
    {
      role: "user",
      parts: [{ text: userStatement }],
    },
  ];
    
    let response = await genAI.models.generateContent({
        model: MODEL_NAME,
        contents: contents,
        config: config
    });

    const tool_call = response.functionCalls?.[0];

    if (tool_call) {
        console.log("\nAI recognized data and requested function call:", tool_call.name);
        
        const { name, args } = tool_call;
        
        if (name === 'databaseSave') {
            const item = args?.item;
            const price = args?.price;
            if (!item || !price){
                return "no item or no price is provided"
            }
            const functionExecutionResult = databaseSave(item, price); 
            console.log("Function executed, result:", functionExecutionResult);

            contents.push(response.candidates[0].content);

            const functionResponsePart = {
                functionResponse: { // Key must be 'functionResponse'
                    name: name,
                    response: { result: functionExecutionResult } 
                }
            };

            contents.push({ role: 'user', parts: [functionResponsePart] });

            const final_response = await genAI.models.generateContent({
              model: MODEL_NAME, // Ensure you use the constant
              contents: contents,
              config: config // Pass the config again
            });

            console.log("\nFinal user-facing AI text response:", final_response.text);
            return final_response.text;
        }
    } else {
        console.log("\nAI did not identify a data-saving request. Response:", response.text);
        return response.text;
    }
}

export default processUserSaleStatement
