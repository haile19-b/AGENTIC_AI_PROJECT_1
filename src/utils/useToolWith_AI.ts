import { FunctionCallingConfigMode } from "@google/genai";
import { genAI } from "../config/genAI";
import { databaseSave, databaseSaveSchema } from "../lib/ToolsFor_AI";

const MODEL_NAME = 'gemini-2.5-flash';

async function processUserSaleStatement(userStatement: string) {
    
    // Initial call: Tell the AI about the available tool
    let response = await genAI.models.generateContent({
        model: MODEL_NAME,
        contents: userStatement,
        config: {
            tools: [databaseSaveSchema], // Pass the schema here
            toolConfig:{
                functionCallingConfig:{
                    mode:FunctionCallingConfigMode.ANY
                }
            }
        },
    });

    // Check if the AI decided to call a function
    //return response
    const functionCall = response.functionCalls?.[0];

    if(!functionCall){
        return {message:"no function is called !"}
    }
    else{
        return functionCall
    }


    if (functionCall) {
        console.log("\nAI recognized data and requested function call:", functionCall.name);
        
        // --- THIS IS WHERE THE FUNCTION EXECUTES ---
        const { name, args } = functionCall;
        
        if (name === 'databaseSave') {
            // Execute the actual function with arguments provided by the AI
            const item = args.item;
            const price = args.price;
            if (!item || !price){
                return "no item on no price is provided"
            }
            const functionResult = databaseSave(item, price); 
            console.log("Function executed, result:", functionResult);

            // Send the function's result back to the AI for a final summary message
            const finalResponse = await genAI.models.generateContent({
                model: MODEL_NAME,
                contents: [
                    userStatement, // Original prompt
                    { role: "model", parts: [{ functionCall: functionCall }] }, // AI's request
                    { role: "function", parts: [{ functionResponse: { name, response: functionResult } }] }, // Your function's output
                ],
                // No tools needed for this final summary response
            });

            console.log("\nFinal user-facing AI text response:", finalResponse.text);
            return finalResponse.text;
        }
    } else {
        // If the AI didn't call a function (e.g., the prompt was "hello")
        console.log("\nAI did not identify a data-saving request. Response:", response.text);
        return response.text;
    }
}

// Example 1: The messy user prompt that the AI parses
export default processUserSaleStatement
// Example 2: Another prompt for another sale
// processUserSaleStatement("I have a new transaction: item is a truck, price 45000 dollars.");
