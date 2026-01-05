
import express from "express";
import { MongoClient } from "mongodb";
import * as dotenv from "dotenv";
import { embed } from "./embedding.service";
dotenv.config();
const app = express();
app.use(express.json());

const client = new MongoClient("mongodb+srv://yogeshkr205_db_user:89LQdfHmuQbKGf8D@cluster0.o5lwvmc.mongodb.net/rag");
const collection = client.db("rag").collection("docs");

app.post("/retrieve", async (req, res) => {
    const { question } = req.body;
    console.log("RAG service received question:", question);
  const embedding = await embed(question);
  console.log("Generated embedding:", embedding);
 
  await client.connect();
  const docs = await collection.aggregate([
    {
      $vectorSearch: {
        index: "rag_index",
        path: "embedding",
        queryVector: embedding,
        numCandidates: 100,
        limit: 3
      }
    }
  ]).toArray();

  res.json({ context: docs.map(d => d.content) });
});

app.listen(4001, () => console.log("RAG Service running on 4001"));
