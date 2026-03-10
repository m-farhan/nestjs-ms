import {
  BadRequestException,
  Body,
  Controller,
  Get,
  Post,
} from "@nestjs/common";
import { randomUUID } from "node:crypto";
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
interface AssistantPayload {
  message: string;
  hotels: Hotel[];
}

interface ChatMessageInput {
  role: ChatRole;
  content: string;
}

interface SearchRequestBody {
  sessionId?: string;
  message?: string;
  messages?: ChatMessageInput[];
  useClientHistory?: boolean;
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
    const sessionId = body.sessionId?.trim() || randomUUID();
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
    const finalText = this.messageToText(finalMessage);
    const formatted = this.parseAssistantPayload(finalText);

    return {
      sessionId,
      message: formatted?.message ?? finalText,
      hotels: formatted?.hotels ?? [],
      formatted: formatted ?? null,
      messages: result.messages
        .filter((m): m is BaseMessage => m instanceof BaseMessage)
        .map((m) => this.serializeMessage(m)),
    };
  }

  private buildConversation(body: SearchRequestBody): BaseMessage[] {
    if (body.message && body.message.trim().length > 0) {
      // Default mode: rely on LangGraph checkpoint memory for prior context.
      return [new HumanMessage(body.message)];
    }

    if (!body.useClientHistory) {
      return [];
    }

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

    return history;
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

  private parseAssistantPayload(content: string): AssistantPayload | null {
    try {
      const parsed = JSON.parse(content) as unknown;
      if (
        parsed &&
        typeof parsed === "object" &&
        "message" in parsed &&
        "hotels" in parsed
      ) {
        const candidate = parsed as {
          message?: unknown;
          hotels?: unknown;
        };
        if (typeof candidate.message === "string" && Array.isArray(candidate.hotels)) {
          return {
            message: candidate.message,
            hotels: candidate.hotels as Hotel[],
          };
        }
      }
    } catch {
      return null;
    }
    return null;
  }
}
