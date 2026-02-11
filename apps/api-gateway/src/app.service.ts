import { Body, Inject, Injectable } from "@nestjs/common";
import { AUTH_HTTP } from "./http-clients/http-clients.consts";
import { HttpService } from "@nestjs/axios";
import { firstValueFrom } from "rxjs";

@Injectable()
export class AppService {
  constructor(@Inject(AUTH_HTTP) private usersHttp: HttpService) {}
  async register(user: any): Promise<any> {
    const { data } = await firstValueFrom(
      this.usersHttp.post(`/register`, user),
    );
    return data;
  }
}
