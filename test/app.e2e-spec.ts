import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import * as request from 'supertest';
import { AppController } from '../dist/app.controller';

import { AuthModule } from '../dist/domains/auth/auth.module';

import { userProviders } from '../dist/domains/user/providers/user.providers';
import { ConfigService } from '@nestjs/config';
import { AuthController } from '../dist/domains/auth/controllers/auth.controller';
import { AuthService } from '../dist/domains/auth/services/auth.service';

describe('AppController (e2e)', () => {
  let app: INestApplication;
  let authController: AuthController;
  let spyAuthService: AuthService;

  beforeEach(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AuthModule],
      controllers: [AppController, AuthController],
      providers: [ConfigService, AuthService, ...userProviders],
    }).compile();

    app = moduleFixture.createNestApplication();

    //TODO: To get out of the warning

    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    authController = app.get<AuthController>(AuthController);
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    spyAuthService = app.get<AuthService>(AuthService);
    await app.init();
  });

  it('/ (GET)', () =>
    request(app.getHttpServer()).get('/').expect(200).expect('Hello World!'));
});
