import { Module } from "@nestjs/common";
import { EventServiceController } from "./event-service.controller";
import { EventServiceService } from "./event-service.service";
import { ConfigModule } from "@nestjs/config";

@Module({
  imports: [ConfigModule.forRoot()],
  controllers: [EventServiceController],
  providers: [EventServiceService],
})
export class EventServiceModule {}
