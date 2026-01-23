import { NestFactory } from "@nestjs/core";
import { EventServiceModule } from "./event-service.module";

async function bootstrap() {
  const app = await NestFactory.create(EventServiceModule);
  await app.listen(3003);
}
bootstrap();
