// Runs the agent once on your machine. The agent itself lives in src/agent.ts,
// which is what LangSmith deploys.
import "dotenv/config";
import { agent } from "./src/agent.ts";

const userName = "Maria";
const cityToSearch = "Ipatinga - MG";

const response = await agent.invoke({
  messages: [
    {
      role: "user",
      content: `My name is ${userName}. Get the weather for ${cityToSearch}`,
    },
  ],
});

console.log(response.structuredResponse);
