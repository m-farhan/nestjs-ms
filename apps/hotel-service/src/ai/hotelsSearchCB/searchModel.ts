import { ChatOpenAI } from "@langchain/openai";
import { searchHotels } from "./searchTool";

const baseModel = new ChatOpenAI({
  model: "gpt-4o-mini",
  temperature: 0.3,
});

const model = baseModel.bindTools([searchHotels]);

export { baseModel };
export default model;
