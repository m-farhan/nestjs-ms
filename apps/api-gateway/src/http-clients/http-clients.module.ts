import { Module } from "@nestjs/common";
import { httpProviders } from "./http-clients.provider";

@Module({
  providers: [...httpProviders],
  exports: [...httpProviders],
})
export class HttpClientsModule {}
