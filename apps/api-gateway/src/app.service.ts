import { SERVICES } from '@app/common';
import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHello(): string {
    return `Hello World! From ${SERVICES.API_GATEWAY}`;
  }
}
