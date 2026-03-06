export const KAFKA_BROKER = "pkc-56d1g.eastus.azure.confluent.cloud:9092";
export const KAFKA_CLIENT_ID = "events-kafka-client-id";
export const KAFKA_CONSUMER_GROUP = "events-kafka-consumer";

//Topics

export const KAFKA_TOPICS = {
  //Users
  USER_REGISTERED: "user.registered",
  USER_LOGIN: "user.login",
  PASSWORD_RESET_REQUESTED: "user.password-reset-requested",

  //Events
  EVENT_CREATED: "event.created",
  EVENT_UPDATED: "event.updated",
  EVENT_CANCELED: "event.canceled",
} as const;
