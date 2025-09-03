import { Inject, Injectable } from '@nestjs/common';
import { CreateCompanyDto } from '../dto/create-company.dto';
import { COMPANY_REPOSITORY, USER_REPOSITORY } from '../../../constants';
import { Company, User } from '../../../shared/models';
import { EventEmitter2, OnEvent } from '@nestjs/event-emitter';
import { GetCompanyDto } from '../dto/get-company.dto';
import { WINSTON_MODULE_PROVIDER } from 'nest-winston';
import { Logger } from 'winston';
import { RequestCreatedEvent } from '../../report/events/request-created.event';
import { ELoggerLevels } from '../../../shared/interfaces/logger.types';
import { EntityNotFoundError } from '../../../shared/ApiErrors/entity-not-found.error';

@Injectable()
export class CompanyService {
  @OnEvent(RequestCreatedEvent.name)
  async handleReduceCompanyBalance(data) {
    await this.reduceCompanyBalance(data.payload.userId);

    this.BalanceLogger.log({
      level: ELoggerLevels.INFO,
      message: 'Company balance has been updated',
      userId: data.payload.userId,
      requestId: data.payload.requestid,
      debit: 1,
    });
  }

  constructor(
    private readonly eventEmitter: EventEmitter2,
    @Inject(COMPANY_REPOSITORY)
    private readonly companyRepository: typeof Company,
    @Inject(USER_REPOSITORY)
    private readonly userRepository: typeof User,
    @Inject(WINSTON_MODULE_PROVIDER)
    private readonly BalanceLogger: Logger
  ) {}

  createCompany({ name, balance }: CreateCompanyDto): Promise<Company> {
    return this.companyRepository.create({ name, balance });
  }

  async updateCompanyBalance(updateCompanyBalanceDto): Promise<Company[]> {
    const { companyId, balance, name } = updateCompanyBalanceDto;
    const result = await this.companyRepository.update(
      { balance, name },
      {
        where: {
          id: companyId,
        },
        returning: true,
      }
    );
    const updatedCompanies = result[1];
    if (!updatedCompanies) {
      throw new EntityNotFoundError();
    }
    return updatedCompanies; // res -> [numberOfUpdatedRecords, updatedRecords[]]. [1] - array of updated records
  }

  getAllCompanies(): Promise<GetCompanyDto[]> {
    return this.companyRepository.findAll();
  }

  getCompanyById(id: string): Promise<GetCompanyDto> {
    return this.companyRepository.findByPk(id);
  }
  //TODO: We concede that there may be competition between
  // the initiators of the request when updating a company's balance sheet in this method.
  async reduceCompanyBalance(userId: string): Promise<void> {
    try {
      const user = await this.findCompanyIdByUserId(userId);
      const companyId = user.company.id;
      const company = await this.companyRepository.findByPk(companyId);

      company.balance -= 1;
      await company.save();
    } catch (err) {
      this.BalanceLogger.log({
        level: ELoggerLevels.ERROR,
        message:
          'An error occurred while updating a balance. The balance has not changed',
        userId: userId,
      });
      throw new EntityNotFoundError();
    }
  }

  private async findCompanyIdByUserId(userId: string): Promise<User> {
    return this.userRepository.findByPk(userId, {
      include: [
        {
          model: Company,
          attributes: ['id'],
        },
      ],
    });
  }
}
