import { INestApplication, ValidationPipe } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { AuthGuard } from '../../../guards/auth.guard';
import { RoleGuard } from '../../../guards/role.guard';
import * as request from 'supertest';
import { ApiKeyController } from './api-key.controller';
import { ApiKeyService } from '../services/api-key.service';
import { v4 as uuidv4 } from 'uuid';

const someUuid = uuidv4();

describe('ApiKeyController', () => {
  let controller: ApiKeyController;
  let app: INestApplication;
  beforeAll(async () => {
    const ApiKeyServiceProviders = {
      provide: ApiKeyService,
      useFactory: () => ({
        createNewApiKey: jest.fn(),
        revokeApiKey: jest.fn(),
        getApiKeyByUserId: jest.fn(),
      }),
    };
    const module: TestingModule = await Test.createTestingModule({
      imports: [ConfigModule.forRoot({})],
      controllers: [ApiKeyController],
      providers: [
        {
          provide: 'ConfigService',
          useValue: ConfigService,
        },
        ApiKeyServiceProviders,
      ],
    })
      .overrideGuard(AuthGuard)
      .useValue({ canActivate: () => true })
      .overrideGuard(RoleGuard)
      .useValue({ canActivate: () => true })
      .compile();

    app = module.createNestApplication();
    controller = module.get<ApiKeyController>(ApiKeyController);
    app.useGlobalPipes(new ValidationPipe());
    await app.init();
  });

  it('Api-key controller should be defined', () => {
    expect(controller).toBeDefined();
  });

  it('Api-key should be created', () =>
    request(app.getHttpServer())
      .post('/api-key')
      .query({ userId: someUuid })
      .expect(201));

  it('Api-key should not be created (has no query params)', () =>
    request(app.getHttpServer()).post('/api-key').expect(400));

  it('Revoke api-key validation correct data', () =>
    request(app.getHttpServer())
      .delete('/api-key')
      .query({ userId: someUuid })
      .expect(200));

  it('Revoke api-key validation incorrect data', () =>
    request(app.getHttpServer()).delete('/api-key').expect(400));

  it('Get api-key validation correct data', () =>
    request(app.getHttpServer())
      .get('/api-key')
      .query({ userId: someUuid })
      .expect(200));

  it('Get api-key validation incorrect data', () =>
    request(app.getHttpServer()).get('/api-key').expect(400));
});
