import express, { Request, Response } from "express";
import fetch from "node-fetch";

// Define interfaces for type safety
interface LoanQueryRequest {
  customerId: string;
  question: string;
}

interface CustomerProfile {
  creditScore: number;
  customerId: string;
  [key: string]: any;
}

interface RagResponse {
  context: string;
}

interface EligibilityResponse {
  eligible: boolean;
  [key: string]: any;
}

interface McpResponse<T> {
  result: T;
  error?: string;
}

const app = express();
app.use(express.json());

app.post("/loan-query", async (req: Request<{}, {}, LoanQueryRequest>, res: Response) => {
  try {
    const { customerId, question } = req.body;

    const ragResponse = await fetch("http://localhost:4001/retrieve", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ question })
    }).then(r => r.json() as Promise<RagResponse>);

    const profileResponse = await fetch("http://localhost:4000/mcp", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        toolName: "getCustomerProfile",
        input: { customerId }
      })
    }).then(r => r.json() as Promise<McpResponse<CustomerProfile>>);

    const eligibilityResponse = await fetch("http://localhost:4000/mcp", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        toolName: "checkGoldLoanEligibility",
        input: { creditScore: profileResponse.result.creditScore }
      })
    }).then(r => r.json() as Promise<McpResponse<EligibilityResponse>>);

    res.json({
      policy: ragResponse.context,
      customer: profileResponse.result,
      decision: eligibilityResponse.result
    });
  } catch (error) {
    res.status(500).json({ error: "Failed to process loan query" });
  }
});

app.listen(4002, () => console.log("Agent Service running on 4002"));