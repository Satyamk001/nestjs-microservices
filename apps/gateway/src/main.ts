import { NestFactory } from '@nestjs/core';
import { GatewayModule } from './gateway.module';
import { Logger } from '@nestjs/common';

async function bootstrap() {
  process.title = 'gateway';
  const logger = new Logger('GatewayBootstrap');
  const app = await NestFactory.create(GatewayModule);
  await app.listen(Number(process.env.GATEWAY_PORT ?? 3000));

  app.enableShutdownHooks();

  logger.log(`Gateway is running on port ${Number(process.env.GATEWAY_PORT ?? 3000) }`);
}
bootstrap();


