
// import OpenAI from "openai";
// import * as dotenv from "dotenv";

// dotenv.config();
// const client = new OpenAI({
//   apiKey: process.env.PERPLEXITY_API_KEY,
//   baseURL: process.env.PERPLEXITY_BASE_URL, // Perplexity base URL
// });

// // const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

// export async function embed(text: string): Promise<number[]> {
//   const res = await client.embeddings.create({
//     model: "sonar",
//     input: text
//   });
//   return res.data[0].embedding;
// }


// now with free model
import fetch from "node-fetch";

export async function embed(text: string): Promise<number[]> {
  const response = await fetch("http://localhost:11434/api/embeddings", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      model: "nomic-embed-text",
      prompt: text
    })
  });
  console.log("this is api response", response);
  const data:any = await response.json();

  if (!data.embedding) {
    throw new Error("Failed to generate embedding");
  }
  console.log("this is the embedding", data.embedding);
  return data.embedding; // length = 768
}
