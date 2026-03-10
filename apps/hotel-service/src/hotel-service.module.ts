import { Module } from "@nestjs/common";
import { ConfigModule } from "@nestjs/config";
import { HotelServiceController } from "./hotel-service.controller";
import { HotelServiceService } from "./hotel-service.service";

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: ["apps/hotel-service/.env", "apps/.env", ".env"],
    }),
  ],
  controllers: [HotelServiceController],
  providers: [HotelServiceService],
})
export class HotelServiceModule {}
