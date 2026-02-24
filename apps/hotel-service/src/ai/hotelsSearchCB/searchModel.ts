import { ChatOpenAI } from "@langchain/openai";
import { searchHotels } from "./searchTool";

const model = new ChatOpenAI({
  model: "gpt-4o-mini",
  temperature: 0.3,
  apiKey: "",
}).bindTools([searchHotels]);

export default model;
