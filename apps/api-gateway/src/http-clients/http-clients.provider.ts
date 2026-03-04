import { HttpService } from "@nestjs/axios";
import axios from "axios";
import { PAYMENTS_HTTP, AUTH_HTTP } from "./http-clients.consts";

export const httpProviders = [
  {
    provide: AUTH_HTTP,
    useFactory: () => {
      return new HttpService(
        axios.create({
          baseURL: "http://localhost:3003",
          timeout: 5000,
        }),
      );
    },
  },
  {
    provide: PAYMENTS_HTTP,
    useFactory: () => {
      return new HttpService(
        axios.create({
          baseURL: "https://api.payments.com",
          timeout: 8000,
        }),
      );
    },
  },
];
