import { Module } from "@nestjs/common";
import { AuthServiceController } from "./auth-service.controller";
import { AuthServiceService } from "./auth-service.service";
import { KafkaModule } from "@app/kafka";
import { PassportModule } from "@nestjs/passport";
import { JwtModule } from "@nestjs/jwt";
import { JwtStrategy } from "./jwt.strategy";
import { PrismaService } from "./prisma.service";
import { ConfigModule } from "@nestjs/config";

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: "apps/auth-service/.env",
    }),
    KafkaModule.register("auth-service-group"),
    PassportModule,
    JwtModule.register({
      secret: process.env.JWT_SECRET || "secret",
      signOptions: { expiresIn: "1d" },
    }),
  ],
  controllers: [AuthServiceController],
  providers: [AuthServiceService, JwtStrategy, PrismaService],
})
export class AuthServiceModule {}
