export const SERVICES = {
  API_GATEWAY: 'api-gateway',
  AUTH_SERVICE: 'auth-service',
  USERS_SERVICE: 'users-service',
  TICKETS_SERVICE: 'tickets-service',
  EVENTS_SERVICE: 'events-service',
  NOTIFICATIONS_SERVICE: 'notifications-service',
  PAYMENTS_SERVICE: 'payments-service',
} as const;
export const SERVICES_PORTS = {
  API_GATEWAY: 3000,
  AUTH_SERVICE: 3001,
  USERS_SERVICE: 3002,
  TICKETS_SERVICE: 3003,
  EVENTS_SERVICE: 3004,
  NOTIFICATIONS_SERVICE: 3005,
  PAYMENTS_SERVICE: 3006,
} as const;
