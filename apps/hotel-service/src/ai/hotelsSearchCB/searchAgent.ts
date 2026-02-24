import { BaseMessage } from "@langchain/core/messages";
import model from "./searchModel";
export interface AgentState {
  messages: BaseMessage[];
}

async function agentNode(state: AgentState): Promise<Partial<AgentState>> {
  const validMessages = state.messages.filter(
    (message): message is BaseMessage => message instanceof BaseMessage,
  );
  const response = await model.invoke(validMessages);

  return {
    messages: [response],
  };
}

export default agentNode;
