import { Module } from "@nestjs/common";
import { AppController } from "./app.controller";
import { AppService } from "./app.service";
import { HttpClientsModule } from "./http-clients/http-clients.module";

@Module({
  imports: [HttpClientsModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
