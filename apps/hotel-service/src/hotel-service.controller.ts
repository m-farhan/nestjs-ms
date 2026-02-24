import {
  BadRequestException,
  Body,
  Controller,
  Get,
  Post,
} from "@nestjs/common";
import {
  AIMessage,
  BaseMessage,
  HumanMessage,
  SystemMessage,
  ToolMessage,
} from "@langchain/core/messages";
import { HotelServiceService } from "./hotel-service.service";
import { hotelAgentGraph } from "./ai/hotelsSearchCB/searchWorkflow";
import { Hotel } from "./util/x";

type ChatRole = "user" | "assistant" | "system";

interface ChatMessageInput {
  role: ChatRole;
  content: string;
}

interface SearchRequestBody {
  sessionId?: string;
  message?: string;
  messages?: ChatMessageInput[];
}
@Controller()
export class HotelServiceController {
  constructor(private readonly hotelServiceService: HotelServiceService) {}

  @Get()
  getHello(): string {
    return this.hotelServiceService.getHello();
  }

  @Post("search")
  async search(@Body() body: SearchRequestBody) {
    const sessionId = body.sessionId?.trim() || "default";
    const messages = this.buildConversation(body);
    if (messages.length === 0) {
      throw new BadRequestException(
        "Provide either `message` (string) or `messages` (array of chat messages).",
      );
    }

    const result = await hotelAgentGraph.invoke(
      { messages },
      { configurable: { thread_id: sessionId } },
    );
    const finalMessage = result.messages[result.messages.length - 1];

    return {
      sessionId,
      message: this.messageToText(finalMessage),
      hotels: this.extractHotels(result.messages),
      messages: result.messages
        .filter((m): m is BaseMessage => m instanceof BaseMessage)
        .map((m) => this.serializeMessage(m)),
    };
  }

  private buildConversation(body: SearchRequestBody): BaseMessage[] {
    const history =
      body.messages
        ?.filter(
          (message): message is ChatMessageInput =>
            Boolean(message) &&
            typeof message.role === "string" &&
            typeof message.content === "string" &&
            message.content.trim().length > 0,
        )
        .map((message) => this.inputToMessage(message)) ?? [];

    const latest =
      body.message && body.message.trim().length > 0
        ? [new HumanMessage(body.message)]
        : [];

    return [...history, ...latest];
  }

  private inputToMessage(message: ChatMessageInput): BaseMessage {
    if (message.role === "assistant") return new AIMessage(message.content);
    if (message.role === "system") return new SystemMessage(message.content);
    return new HumanMessage(message.content);
  }

  private messageToText(message: BaseMessage): string {
    if (typeof message.content === "string") return message.content;
    return JSON.stringify(message.content);
  }

  private serializeMessage(message: BaseMessage): ChatMessageInput {
    if (message instanceof AIMessage) {
      return { role: "assistant", content: this.messageToText(message) };
    }
    if (message instanceof SystemMessage) {
      return { role: "system", content: this.messageToText(message) };
    }
    if (message instanceof ToolMessage) {
      return {
        role: "assistant",
        content: `Tool result: ${this.messageToText(message)}`,
      };
    }
    return { role: "user", content: this.messageToText(message) };
  }

  private extractHotels(messages: BaseMessage[]): Hotel[] | null {
    for (let i = messages.length - 1; i >= 0; i -= 1) {
      const message = messages[i];
      if (!(message instanceof ToolMessage)) continue;

      const content = this.messageToText(message);
      try {
        const parsed = JSON.parse(content) as unknown;
        if (Array.isArray(parsed)) {
          return parsed as Hotel[];
        }
      } catch {
        return null;
      }
    }

    return null;
  }
}
