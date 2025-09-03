import { INestApplication, ValidationPipe } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import { ConfigModule } from '@nestjs/config';
import { AuthController } from './auth.controller';
import { AuthService } from '../services/auth.service';
import * as request from 'supertest';
import { RateLimiterGuard } from 'nestjs-rate-limiter';

const loginDtoData = {
  email: 'test@test.test',
  password: 'test',
};

describe('AuthController', () => {
  let controller: AuthController;
  let app: INestApplication;
  beforeAll(async () => {
    const AuthServiceProviders = {
      provide: AuthService,
      useFactory: () => ({
        login: jest.fn(),
      }),
    };
    const module: TestingModule = await Test.createTestingModule({
      imports: [ConfigModule.forRoot({})],
      controllers: [AuthController],
      providers: [AuthServiceProviders],
    })
      .overrideGuard(RateLimiterGuard)
      .useValue({ canActivate: () => true })
      .compile();

    app = module.createNestApplication();
    controller = module.get<AuthController>(AuthController);
    app.useGlobalPipes(new ValidationPipe());
    await app.init();
  });

  it('Auth controller should be defined', () => {
    expect(controller).toBeDefined();
  });

  it('Login validation correct data', () =>
    request(app.getHttpServer())
      .get('/auth/login')
      .query(loginDtoData)
      .expect(200));

  it('Login validation incorrect data', () =>
    request(app.getHttpServer())
      .get('/auth/login')
      .query({ ...loginDtoData, email: 'wrong.email-format@' })
      .expect(400));
});
