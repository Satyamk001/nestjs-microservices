import { Controller, Get } from '@nestjs/common';
import { CatelogService } from './catelog.service';

@Controller()
export class CatelogController {
  constructor(private readonly catelogService: CatelogService) {}

  @Get()
  getHello(): string {
    return this.catelogService.getHello();
  }
}
