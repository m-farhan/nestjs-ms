import { Module } from "@nestjs/common";
import { EventServiceController } from "./event-service.controller";
import { EventServiceService } from "./event-service.service";
import { ConfigModule } from "@nestjs/config";
import { PrismaService } from "./prisma.service";

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: "apps/event-service/.env",
    }),
  ],
  controllers: [EventServiceController],
  providers: [EventServiceService, PrismaService],
})
export class EventServiceModule {}
