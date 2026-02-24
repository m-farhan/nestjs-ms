import {
  Annotation,
  END,
  MemorySaver,
  START,
  StateGraph,
  messagesStateReducer,
} from "@langchain/langgraph";
import { AIMessage } from "@langchain/core/messages";
import agentNode, { AgentState } from "./searchAgent";
import toolNode from "./searchToolNode";

const AgentStateAnnotation = Annotation.Root({
  messages: Annotation<AgentState["messages"]>({
    reducer: messagesStateReducer,
    default: () => [],
  }),
});

const workflow = new StateGraph(AgentStateAnnotation)
  .addNode("agent", agentNode)
  .addNode("tools", toolNode)
  .addEdge(START, "agent")
  .addConditionalEdges("agent", (state) => {
    const lastMessage = state.messages[state.messages.length - 1];
    if (!(lastMessage instanceof AIMessage)) {
      return END;
    }

    if (lastMessage.tool_calls?.length) {
      return "tools";
    }

    return END;
  })
  .addEdge("tools", "agent");

const checkpointer = new MemorySaver();
export const hotelAgentGraph = workflow.compile({ checkpointer });
