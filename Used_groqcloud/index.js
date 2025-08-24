console.log("learing generative ai with javascript");
import Groq from "groq-sdk";

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,});

async function main () {
    const response = await groq.chat.completions.create({
      messages: [
        {
          role: "user",
          content: "explain how to learn generative ai with javascript",
        },
      ],
      model: "openai/gpt-oss-20b",
    })
    console.log(response.choices[0].message);
    
}
main();