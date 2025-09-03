import { Test, TestingModule } from '@nestjs/testing';
import { UserController } from './user.controller';
import { UserService } from '../services/user.service';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { INestApplication, ValidationPipe } from '@nestjs/common';
import * as request from 'supertest';
import { AuthGuard } from '../../../guards/auth.guard';
import { RoleGuard } from '../../../guards/role.guard';
import { v4 as uuidv4 } from 'uuid';
import { ERoles } from '../../../shared/interfaces/role.types';
import { AccessTokenMockedMiddleware } from '../../../middlewares/mock/access-token.mocked.middleware';

const userId = uuidv4();

const mockedUser = {
  id: userId,
  email: 'vladislavthedeveloper@gmail.com',
  password_hash: '$2a$10$bCHkRNMx.Ya4PlO7j8ITk.88EvHSwzhLNySDzHU3cnDSDtrOA0PX2',
  role: ERoles.SUPERADMIN,
  name: 'Vlad Konovalov',
  tg_id: null,
  company_id: null,
  api_key_id: null,
  apiKey: null,
};
const mockedUserData = {
  email: 'mocked@email.com',
  password: 'some-password',
  name: 'myName',
  role: 'user',
  company: {
    name: 'testCompanyName',
  },
};
const wrongUserData = {};

const tgUserData = {
  name: 'string',
  companyId: 'string',
  tgId: '123456',
  username: 'string',
};

describe('UserController', () => {
  let controller: UserController;
  let app: INestApplication;
  beforeAll(async () => {
    const UserServiceProviders = {
      provide: UserService,
      useFactory: () => ({
        findAll: jest.fn(() => []),
        create: jest.fn((data) => data),
        getUserInfo: jest.fn(() => mockedUser),
        findUserById: jest.fn((userId) => userId),
        updateUser: jest.fn((data) => data),
        addUserToCompany: jest.fn((data) => data),
        createTgUser: jest.fn((data) => data),
      }),
    };
    const module: TestingModule = await Test.createTestingModule({
      imports: [ConfigModule.forRoot({})],
      controllers: [UserController],
      providers: [
        {
          provide: 'ConfigService',
          useValue: ConfigService,
        },
        UserServiceProviders,
      ],
    })
      .overrideGuard(AuthGuard)
      .useValue({ canActivate: () => true })
      .overrideGuard(RoleGuard)
      .useValue({ canActivate: () => true })
      .compile();

    app = module.createNestApplication();
    controller = module.get<UserController>(UserController);
    app.use(new AccessTokenMockedMiddleware().use);
    app.useGlobalPipes(new ValidationPipe());
    await app.init();
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  it('find all users is defined', () =>
    request(app.getHttpServer()).get('/user/').expect(200).expect([]));

  it('Correct data validation', () =>
    request(app.getHttpServer())
      .post('/user/')
      .send(mockedUserData)
      .expect(201));

  it('Create user incorrect data validation', () =>
    request(app.getHttpServer())
      .post('/user/')
      .send(wrongUserData)
      .expect(400));

  it('Get me is defined', () =>
    request(app.getHttpServer())
      .get('/user/me')
      .query({ adminId: 'someId' })
      .expect(200));

  it('Get user by id is defined', () =>
    request(app.getHttpServer()).get(`/user/${userId}`).expect(200));

  it('Update user correct data validation', () =>
    request(app.getHttpServer())
      .patch(`/user/${userId}`)
      .send(mockedUserData)
      .expect(200));

  it('Update user incorrect data validation', () =>
    request(app.getHttpServer())
      .patch(`/user/${userId}`)
      .send({ ...mockedUserData, role: ERoles.SUPERADMIN })
      .expect(400));

  it('Add user to company is defined', () =>
    request(app.getHttpServer())
      .patch(`/user/${userId}/company`)
      .query({ companyId: userId })
      .expect(200));

  it('create Telegram user correct data validation', () =>
    request(app.getHttpServer())
      .post('/user/createTgUser')
      .send(tgUserData)
      .expect(201));

  it('create Telegram user incorrect data validation', () =>
    request(app.getHttpServer())
      .post('/user/createTgUser')
      .send({ ...tgUserData, tgId: null })
      .expect(400));
});
