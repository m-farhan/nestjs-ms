import { Injectable, Logger } from "@nestjs/common";
import { PrismaClient } from "./generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import { ConfigService } from "@nestjs/config";

@Injectable()
export class PrismaService extends PrismaClient {
  // private readonly logger = new Logger("hfasd", { timestamp: true });
  constructor(private readonly configService: ConfigService) {
    const connectionString = configService.get<string>("DATABASE_URL"); //
    const adapter = new PrismaPg({
      connectionString,
    });
    super({ adapter });
  }
}
