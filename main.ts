import { ChatOpenAI, tools } from "@langchain/openai";
import "dotenv/config";
import { createAgent, tool } from "langchain";
import * as z from "zod";

const OPENAI_API_KEY = process.env.OPENAI_API_KEY;

const model = new ChatOpenAI({ model: "gpt-5.4-mini", apiKey: OPENAI_API_KEY });

const greetUser = tool(
  ({ name }) => {
    return `Hello, ${name}!`;
  },
  {
    name: "greetUser",
    description: "Greet a user by their name",
    schema: z.object({
      name: z.string().describe("The name of the user to greet"),
    }),
  },
);

const webSearch = tool(
  async ({ query }) => {
    const result = await model.invoke(query, { tools: [tools.webSearch()] });
    return result.text;
  },
  {
    name: "webSearch",
    description:
      "Search the web for up-to-date information, such as the current weather",
    schema: z.object({
      query: z.string().describe("What to search for"),
    }),
  },
);

const WeatherAnswer = z.object({
  userName: z.string().describe("The name of the user who asked"),
  cityWeather: z
    .string()
    .describe("Short summary of the current weather in the city"),
});

const agent = createAgent({
  model,
  tools: [webSearch, greetUser],
  responseFormat: WeatherAnswer,
});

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
