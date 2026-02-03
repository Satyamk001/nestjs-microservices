import { NestFactory } from '@nestjs/core';
import { CatelogModule } from './catelog.module';
import { Logger } from '@nestjs/common';
import { Transport, MicroserviceOptions } from '@nestjs/microservices';

async function bootstrap() {
  process.title = 'catelog';
  const logger = new Logger('CatelogBootstrap');
  const port = Number(process.env.CATALOG_TCP_PORT ?? 4412);
  const app = await NestFactory.createMicroservice<MicroserviceOptions>(CatelogModule,
    {
      transport: Transport.TCP,
      options: {
        host: '0.0.0.0',
        port,
      },
    }
  )
  app.enableShutdownHooks();
  await app.listen();
  logger.log(`Catelog is running on port ${port}`);
}
bootstrap();
