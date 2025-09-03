import { INestApplication, ValidationPipe } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import { ConfigModule } from '@nestjs/config';
import * as request from 'supertest';
import { ENetworks } from '../../../shared/interfaces/network.types';
import { ApiKeyGuard } from '../../../guards/api-key.guard';
import { CheckController } from './check.controller';
import { RequestService } from '../services/request.service';
import { RateLimiterGuard } from 'nestjs-rate-limiter';
import { AccessTokenMockedMiddleware } from '../../../middlewares/mock/access-token.mocked.middleware';

const checkWawlletBodyDto = {
  network: ENetworks.BITCOIN,
  walletAddress: '123123123',
  traceId: '123123123',
};

describe('CheckController', () => {
  let controller: CheckController;
  let app: INestApplication;
  beforeAll(async () => {
    const RequestServiceProviders = {
      provide: RequestService,
      useFactory: () => ({
        getRequestHistoryByUserId: jest.fn(),
        checkWallet: jest.fn(),
      }),
    };
    const module: TestingModule = await Test.createTestingModule({
      imports: [ConfigModule.forRoot({})],
      controllers: [CheckController],
      providers: [RequestServiceProviders],
    })
      .overrideGuard(ApiKeyGuard)
      .useValue({ canActivate: () => true })
      .overrideGuard(RateLimiterGuard)
      .useValue({ canActivate: () => true })
      .compile();

    app = module.createNestApplication();
    controller = module.get<CheckController>(CheckController);
    app.use(new AccessTokenMockedMiddleware().use);
    app.useGlobalPipes(new ValidationPipe());
    await app.init();
  });

  it('Check controller should be defined', () => {
    expect(controller).toBeDefined();
  });

  it('Get request history is defined', () =>
    request(app.getHttpServer()).get('/check/history').expect(200));

  it('Check wallet validation correct params', () =>
    request(app.getHttpServer())
      .post('/check/address')
      .send({ ...checkWawlletBodyDto })
      .expect(200));

  it('Check wallet validation incorrect data (incorrect network)', () =>
    request(app.getHttpServer())
      .post('/check/address')
      .send({ ...checkWawlletBodyDto, network: 'wrongNetwork' })
      .expect(400));

  it('Check transaction validation correct data', () =>
    request(app.getHttpServer())
      .post('/check/tx')
      .send({ ...checkWawlletBodyDto, tx: 'transactionHash' })
      .expect(200));

  it('Check transaction validation correct data', () =>
    request(app.getHttpServer())
      .post('/check/tx')
      .send({ ...checkWawlletBodyDto })
      .expect(400));
});
