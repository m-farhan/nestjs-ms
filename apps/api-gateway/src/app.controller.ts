import {
  All,
  Body,
  Controller,
  Get,
  HttpException,
  HttpStatus,
  Inject,
  Post,
  Query,
  Req,
} from "@nestjs/common";
import { AppService } from "./app.service";
import { AUTH_HTTP } from "./http-clients/http-clients.consts";
import { HttpService } from "@nestjs/axios";
import { firstValueFrom } from "rxjs";
import { AxiosError } from "axios";

@Controller("auth")
export class AppController {
  //constructor(private readonly appService: AppService) {}
  constructor(@Inject(AUTH_HTTP) private usersHttp: HttpService) {}
  // @Post("auth/register")
  // async register(@Body() dto: any): Promise<any> {
  //   return await this.appService.register(dto);
  // }
  @Get("/hello") hello(@Query("user") a: string) {
    return a;
  }
  @All("*")
  async proxy(@Req() req: Request) {
    const url: string = req.url.replace("/auth", "");
    console.log(req.method);
    console.log(url);
    try {
      const { data } = await firstValueFrom(
        this.usersHttp.request({
          method: req.method,
          url,
          data: req.body,
          //headers: req.headers,
        }),
      );

      return data;
    } catch (err) {
      const error = err as AxiosError;

      if (error.response) {
        // Upstream responded with 4xx/5xx
        throw new HttpException(
          error.response.data as string,
          error.response.status,
        );
      }

      if (error.request) {
        // No response (timeout, DNS, connection refused)
        throw new HttpException(
          { message: "Upstream service unavailable" },
          HttpStatus.BAD_GATEWAY,
        );
      }

      // Something else
      throw new HttpException(
        { message: "Proxy error" },
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }
}
