import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({})

const user_email = `
Hi team, I found a couple of issues.
First, the login button is misaligned on mobile screens (High priority!).
Also, the 'about us' page has a typo in the header, but that's minor.
Lastly, the app crashes when I try to upload a PDF larger than 5MB.
`

const prompt = `Extract the bugs from this email: ${user_email}
Return them as a list with priority levels.
please dont include any other text. Just a valid json object .
sample json:
{{
[
  "bug1", "bug2"
  ]
}}`

export const askAI = async(prompt:string)=>{
    const response = await ai.models.generateContent({
        model:"gemini-2.5-flash",
        contents:prompt
    })

    console.log(response)

    return response
}

askAI(prompt)