import {
  BaseMessage,
  SystemMessage,
  ToolMessage,
} from "@langchain/core/messages";
import model, { baseModel } from "./searchModel";
export interface AgentState {
  messages: BaseMessage[];
}

const RESPONSE_FORMAT_SYSTEM_PROMPT = `
You are a hotel search assistant.
Always return the final assistant answer as strict JSON (no markdown, no extra text) with this schema:
{
  "message": string,
  "hotels": Array<{
    "id": string,
    "name": string,
    "city": string,
    "price": number,
    "rating": number,
    "amenities": string[]
  }>
}

Rules:
- Use the tool when hotel data is needed.
- If no hotels match, return "hotels": [].
- Keep "message" concise and user-friendly.
`.trim();

async function agentNode(state: AgentState): Promise<Partial<AgentState>> {
  const validMessages = state.messages.filter(
    (message): message is BaseMessage => message instanceof BaseMessage,
  );
  const hasSystemMessage = validMessages.some(
    (message) => message instanceof SystemMessage,
  );
  const messagesForModel = hasSystemMessage
    ? validMessages
    : [new SystemMessage(RESPONSE_FORMAT_SYSTEM_PROMPT), ...validMessages];
  const lastMessage = messagesForModel[messagesForModel.length - 1];
  const runnable =
    lastMessage instanceof ToolMessage ? (baseModel ?? model) : model;
  const response = await runnable.invoke(messagesForModel);

  return {
    messages: [response],
  };
}

export default agentNode;
