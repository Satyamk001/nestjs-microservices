import { Injectable } from '@nestjs/common';

@Injectable()
export class CatelogService {
  getHello(): string {
    return 'Hello World!';
  }
}
