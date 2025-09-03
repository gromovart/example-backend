import { NestFactory, Reflector } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { AuthGuard } from './guards/auth.guard';
import { ConfigService } from '@nestjs/config';
import { SeedService } from './shared/modules/database/services/seed.service';
import { UserModule } from './domains/user/user.module';
import { CompanyModule } from './domains/company/company.module';
import { AuthModule } from './domains/auth/auth.module';
import { ReportModule } from './domains/report/report.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.useGlobalPipes(new ValidationPipe({ transform: true }));
  const configService = app.get(ConfigService);
  const adminApiConfig = new DocumentBuilder()
    .setTitle('Wallert Admin API docs')
    .setDescription('Protected API for admin panel')
    .setVersion('1')
    .addSecurity('jwt', {
      type: 'apiKey',
      in: 'header',
      name: 'access-token',
    })
    .addServer(configService.get('BASE_API_URL') || 'http://localhost:3000/')
    .build();

  const userApiConfig = new DocumentBuilder()
    .setTitle('Wallert User API docs')
    .setDescription('Api docs for clients')
    .addApiKey(
      {
        type: 'apiKey',
        in: 'header',
        name: 'api-key',
      },
      'api-key'
    )
    .addServer(configService.get('BASE_API_URL') || 'http://localhost:3000/')
    .setVersion('1')
    .build();

  const adminApiDoc = SwaggerModule.createDocument(app, adminApiConfig, {
    include: [UserModule, CompanyModule, AuthModule],
  });
  const userApiDoc = SwaggerModule.createDocument(app, userApiConfig, {
    include: [ReportModule],
  });
  SwaggerModule.setup('api/admin', app, adminApiDoc);
  SwaggerModule.setup('api/v1', app, userApiDoc);
  const reflector = app.get(Reflector);
  app.useGlobalGuards(new AuthGuard(reflector, configService));
  app.enableCors({ origin: '*' });
  const seedService = new SeedService(configService);
  await seedService.seed();
  await app.listen(process.env.PORT || 3000);
}
bootstrap();
