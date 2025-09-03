import { INestApplication, ValidationPipe } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import { ConfigModule } from '@nestjs/config';
import * as request from 'supertest';
import { TokenController } from './token.controller';
import { TokenService } from '../services/token.service';
import { ETokenNetworks } from '../../../shared/interfaces/network.types';
import { ApiKeyGuard } from '../../../guards/api-key.guard';

describe('TokenController', () => {
  let controller: TokenController;
  let app: INestApplication;
  beforeAll(async () => {
    const ApiKeyServiceProviders = {
      provide: TokenService,
      useFactory: () => ({
        getAvailableTokens: jest.fn(),
      }),
    };
    const module: TestingModule = await Test.createTestingModule({
      imports: [ConfigModule.forRoot({})],
      controllers: [TokenController],
      providers: [ApiKeyServiceProviders],
    })
      .overrideGuard(ApiKeyGuard)
      .useValue({ canActivate: () => true })
      .compile();

    app = module.createNestApplication();
    controller = module.get<TokenController>(TokenController);
    app.useGlobalPipes(new ValidationPipe());
    await app.init();
  });

  it('Token controller should be defined', () => {
    expect(controller).toBeDefined();
  });

  it('get available tokens validation correct data', () =>
    request(app.getHttpServer())
      .get(`/token/${ETokenNetworks.BITCOIN}`)
      .expect(200));

  it('get available tokens ', () =>
    request(app.getHttpServer()).get('/token/someNetwork').expect(400));
});
