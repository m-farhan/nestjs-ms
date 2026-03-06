import {
  Body,
  Controller,
  Get,
  Post,
  Request,
  UseGuards,
} from "@nestjs/common";
import { AuthServiceService } from "./auth-service.service";
import { LoginDto, RegisterDto } from "@app/common";
import { AuthGuard } from "@nestjs/passport";
import {
  Ctx,
  EventPattern,
  KafkaContext,
  Payload,
} from "@nestjs/microservices";
import { KAFKA_TOPICS } from "@app/kafka";

@Controller()
export class AuthServiceController {
  constructor(private readonly authServiceService: AuthServiceService) {}

  @Post("register")
  register(@Body() dto: RegisterDto) {
    return this.authServiceService.register(dto.email, dto.password, dto.name);
  }
  @EventPattern(KAFKA_TOPICS.USER_REGISTERED) // Subscribe to the 'your-topic-name' topic
  handleEvent(@Payload() message: any, @Ctx() context: KafkaContext) {
    console.log(`Received message: ${JSON.stringify(message)}`);
    const originalMessage = context.getMessage();
    // You can access headers, key, and value from the original message if needed
    console.log(`Message key: ${originalMessage?.key?.toString()}`);
    console.log(`Message headers: ${JSON.stringify(originalMessage.headers)}`);

    // NestJS automatically transforms the incoming Buffer into a string or parses as JSON if object-like.
  }
  // @Post("login")
  // login(@Body() dto: LoginDto) {
  //   return this.authServiceService.login(dto.email, dto.password);
  // }

  // @UseGuards(AuthGuard("jwt"))
  // @Get("profile")
  // getProfile(@Request() req: { user: { userId: string } }) {
  //   return this.authServiceService.getProfile(req.user.userId);
  // }
}
