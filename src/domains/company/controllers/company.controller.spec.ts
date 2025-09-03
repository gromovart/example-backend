import { INestApplication, ValidationPipe } from '@nestjs/common';
import { Test, TestingModule } from '@nestjs/testing';
import { ConfigModule } from '@nestjs/config';
import * as request from 'supertest';
import { v4 as uuidv4 } from 'uuid';
import { CompanyController } from './company.controller';
import { CompanyService } from '../services/company.service';

const someUuid = uuidv4();

const createCompanyDtoData = {
  name: 'test',
  balance: 123,
};

describe('CompanyController', () => {
  let controller: CompanyController;
  let app: INestApplication;
  beforeAll(async () => {
    const CompanyServiceProviders = {
      provide: CompanyService,
      useFactory: () => ({
        createCompany: jest.fn(),
        updateCompanyBalance: jest.fn(),
        getAllCompanies: jest.fn(),
        getCompanyById: jest.fn(),
      }),
    };
    const module: TestingModule = await Test.createTestingModule({
      imports: [ConfigModule.forRoot({})],
      controllers: [CompanyController],
      providers: [CompanyServiceProviders],
    }).compile();

    app = module.createNestApplication();
    controller = module.get<CompanyController>(CompanyController);
    app.useGlobalPipes(new ValidationPipe());
    await app.init();
  });

  it('Company controller should be defined', () => {
    expect(controller).toBeDefined();
  });

  it('Create company validation correct data', () =>
    request(app.getHttpServer())
      .post('/company')
      .send(createCompanyDtoData)
      .expect(201));

  it('Create company validation string balance data', () =>
    request(app.getHttpServer())
      .post('/company')
      .send({ ...createCompanyDtoData, balance: 'some balance 111' })
      .expect(400));

  it('Create company validation - company name is not defined', () =>
    request(app.getHttpServer())
      .post('/company')
      .send({ ...createCompanyDtoData, name: null })
      .expect(400));

  it('Get all companies is defined', () =>
    request(app.getHttpServer()).get('/company').expect(200));

  it('Update company validation correct data', () =>
    request(app.getHttpServer())
      .patch(`/company/${someUuid}`)
      .send(createCompanyDtoData)
      .expect(200));

  it('Update company validation incorrect data (balance is string)', () =>
    request(app.getHttpServer())
      .patch(`/company/${someUuid}`)
      .send({ ...createCompanyDtoData, balance: 'some string 11' })
      .expect(400));

  it('Update company validation incorrect data (companyId is not uuid)', () =>
    request(app.getHttpServer())
      .patch('/company/notUuidString')
      .send({ ...createCompanyDtoData, balance: 'some string 11' })
      .expect(400));

  it('Get company by id is defined', () =>
    request(app.getHttpServer()).get(`/company/${someUuid}`).expect(200));
});
