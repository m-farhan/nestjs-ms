export const KAFKA_BROKER = process.env.KAFKA_BROKER ?? 'localhost:9093';
export const KAFKA_CLIENT_ID = 'events-kafka-client-id';
export const KAFKA_CONSUMER_GROUP = 'events-kafka-consumer';

//Topics

export const KAFKA_TOPICS = {
  //Users
  USER_REGISTERED: 'user.registered',
  USER_LOGIN: 'user.login',
  PASSWORD_RESET_REQUESTED: 'user.password-reset-requested',

  //Events
  EVENT_CREATED: 'event.created',
  EVENT_UPDATED: 'event.updated',
  EVENT_CANCELED: 'event.canceled',
} as const;
