import { AIMessage, ToolMessage } from "@langchain/core/messages";
import { AgentState } from "./searchAgent";
import { searchHotels } from "./searchTool";

async function toolNode(state: AgentState): Promise<Partial<AgentState>> {
  const last = state.messages[state.messages.length - 1];
  if (!(last instanceof AIMessage) || !last.tool_calls?.length) return {};

  const results: ToolMessage[] = [];
  for (let index = 0; index < last.tool_calls.length; index += 1) {
    const call = last.tool_calls[index];
    if (!call) continue;
    const result = await searchHotels.invoke(call.args);
    results.push(
      new ToolMessage({
        content: result,
        tool_call_id: call.id ?? `tool_call_${index}`,
        name: call.name,
      }),
    );
  }

  return {
    messages: results,
  };
}

export default toolNode;
