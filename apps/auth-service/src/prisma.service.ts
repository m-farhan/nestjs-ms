import { Injectable } from "@nestjs/common";
import { PrismaClient } from "../src/prisma/generated/prisma/client";
import { PrismaPg } from "@prisma/adapter-pg";
import { ConfigService } from "@nestjs/config";

@Injectable()
export class PrismaService extends PrismaClient {
  constructor(private readonly configService: ConfigService) {
    const connectionString = configService.get<string>("DATABASE_URL"); //
    console.log("DATABASE_URL:", connectionString); // Log the connection string to verify it's being read correctly
    const adapter = new PrismaPg({
      connectionString,
    });
    super({ adapter });
  }
}
