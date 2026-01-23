import { Body, Controller, Get, Logger, Param, Post } from "@nestjs/common";
import { EventServiceService } from "./event-service.service";
import { UserModel } from "./generated/prisma/models";

@Controller()
export class EventServiceController {
  private readonly logger = new Logger(EventServiceController.name);
  constructor(private readonly eventServiceService: EventServiceService) {}
  @Get("user")
  async getFilteredPosts(): Promise<UserModel[]> {
    return this.eventServiceService.users({});
  }

  @Post("user")
  async signupUser(
    @Body() userData: { name?: string; email: string },
  ): Promise<UserModel> {
    return this.eventServiceService.createUser(userData);
  }
}
