import { DynamicModule, Module } from "@nestjs/common";
import { ClientsModule, Transport } from "@nestjs/microservices";
import {
  KAFKA_BROKER,
  KAFKA_CLIENT_ID,
  KAFKA_CONSUMER_GROUP,
} from "./constants/kafka.constants";

export const KAFKA_SERVICE = "KAFKA_SERVICE";

@Module({})
export class KafkaModule {
  static register(consumerGroup?: string): DynamicModule {
    return {
      module: KafkaModule,
      imports: [
        ClientsModule.register([
          {
            name: KAFKA_SERVICE,
            transport: Transport.KAFKA,
            options: {
              client: {
                clientId: KAFKA_CLIENT_ID,
                brokers: [KAFKA_BROKER],
                ssl: true, // Required for Confluent Cloud
                sasl: {
                  // Required for Confluent Cloud
                  mechanism: "plain",
                  username: "JIKX24EPR43DNWR2",
                  password:
                    "cfltuDsOtmNNnRvNTF+ZFsghMFT+7e/zDEz+XRsdfV75OTNFWotLFzfwsIpVaUjQ",
                },
              },
              consumer: {
                groupId: consumerGroup ?? KAFKA_CONSUMER_GROUP,
              },
            },
          },
        ]),
      ],
      exports: [ClientsModule],
    };
  }
}
