
import express from "express";
import { tools } from "./registry";

const app = express();
app.use(express.json());

app.post("/mcp", async (req, res) => {
  const { toolName, input } = req.body;
  const tool = tools[toolName];
  if (!tool) return res.status(400).json({ error: "Tool not allowed" });

  const result = await tool.execute(input);
  res.json({ toolName, result });
});

app.listen(4000, () => console.log("MCP Server running on 4000"));
