import { Module } from '@nestjs/common';
import { CompanyController } from './controllers/company.controller';
import { CompanyService } from './services/company.service';
import { companyProviders } from './providers/company.providers';
import { userProviders } from '../user/providers/user.providers';

@Module({
  controllers: [CompanyController],
  providers: [CompanyService, ...companyProviders, ...userProviders],
})
export class CompanyModule {}
