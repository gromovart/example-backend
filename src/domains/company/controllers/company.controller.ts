import {
  Body,
  Controller,
  Get,
  Param,
  Patch,
  Post,
  UseGuards,
} from '@nestjs/common';
import {
  ApiOperation,
  ApiResponse,
  ApiSecurity,
  ApiTags,
} from '@nestjs/swagger';
import { CompanyService } from '../services/company.service';
import { CreateCompanyDto } from '../dto/create-company.dto';
import { UpdateCompanyBalanceBodyDto } from '../dto/update-company-balance-body.dto';
import { RoleGuard } from '../../../guards/role.guard';
import { GetCompanyDto } from '../dto/get-company.dto';
import { GetCompanyFullInfoDto } from '../dto/get-company-full-info.dto';
import { BaseCompanyRequestParamsDto } from '../dto/base.company-request-params.dto';

@UseGuards(RoleGuard)
@ApiSecurity('jwt')
@ApiTags('Company')
@Controller('company')
export class CompanyController {
  constructor(private readonly companyService: CompanyService) {}

  @ApiOperation({
    summary: 'Create new company',
  })
  @Post()
  async createCompany(@Body() createCompanyDto: CreateCompanyDto) {
    return this.companyService.createCompany(createCompanyDto);
  }

  @ApiOperation({
    summary: 'Update balance',
    description: 'Update company balance by companyId',
  })
  @ApiResponse({
    status: 200,
    description: 'The balance has been updated',
  })
  @ApiResponse({
    status: 500,
    description: 'Update balance error',
  })
  @Patch(':companyId')
  async updateCompanyBalance(
    @Param() updateCompanyParamsDto: BaseCompanyRequestParamsDto,
    @Body() updateBalanceDto: UpdateCompanyBalanceBodyDto
  ) {
    return this.companyService.updateCompanyBalance({
      ...updateCompanyParamsDto,
      ...updateBalanceDto,
    });
  }

  @ApiOperation({
    summary: 'Get all companies',
    description: 'This action returns all companies',
  })
  @ApiResponse({
    status: 200,
    type: GetCompanyDto,
    isArray: true,
  })
  @Get()
  getAllCompanies(): Promise<GetCompanyDto[]> {
    return this.companyService.getAllCompanies();
  }

  @ApiOperation({
    summary: 'Get company by id',
    description: 'Return single company data',
  })
  @ApiResponse({
    status: 200,
    type: GetCompanyFullInfoDto,
  })
  @Get(':companyId')
  getCompanyById(
    @Param() getCompanyParamsDto: BaseCompanyRequestParamsDto
  ): Promise<GetCompanyFullInfoDto> {
    return this.companyService.getCompanyById(getCompanyParamsDto.companyId);
  }
}
