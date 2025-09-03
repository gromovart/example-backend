import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UseGuards,
  Query,
  Req,
} from '@nestjs/common';
import { UserService } from '../services/user.service';
import { CreateUserDto } from '../dto/create-user.dto';
import { UpdateUserDto } from '../dto/update-user.dto';
import {
  ApiOperation,
  ApiResponse,
  ApiSecurity,
  ApiTags,
} from '@nestjs/swagger';
import { AdminRoute, RoleGuard } from '../../../guards/role.guard';
import { ERoles } from '../../../shared/interfaces/role.types';
import { GetUserDto } from '../dto/get-user.dto';
import { User } from '../../../shared/models';
import { Request } from 'express';
import { CreateUserResponseDto } from '../dto/create-user-response.dto';
import {
  CreateTgUserDto,
  CreateTgUserResponseDto,
} from '../dto/create-tg-user.dto';
import { InvalidRequestDataError } from '../../../shared/ApiErrors/invalid-request-data.error';

@ApiTags('User')
@UseGuards(RoleGuard)
@ApiSecurity('jwt')
@Controller('user')
// @UseInterceptors(AccessTokenInterceptor)
export class UserController {
  constructor(private readonly userService: UserService) {}

  @AdminRoute(ERoles.ADMIN)
  @ApiResponse({
    status: 201,
    description: 'User has been created',
    type: CreateUserResponseDto,
  })
  @ApiResponse({
    status: 409,
    description: 'User already exist',
  })
  @AdminRoute(ERoles.ADMIN)
  @Post()
  create(@Body() createUserDto: CreateUserDto) {
    return this.userService.create(createUserDto);
  }

  @AdminRoute(ERoles.ADMIN)
  @ApiResponse({
    status: 200,
    type: GetUserDto,
    isArray: true,
  })
  @AdminRoute(ERoles.ADMIN)
  @Get()
  findAll(): Promise<User[] | void> {
    return this.userService.findAll();
  }

  @AdminRoute(ERoles.ADMIN)
  @Get('/me')
  getUserInfo(@Req() request: Request) {
    const adminId = request['user'].adminId;
    if (typeof adminId === 'string') {
      return this.userService.findUserById(adminId);
    } else {
      throw new InvalidRequestDataError('User does not exist'); // // adminId is substituted in interceptor
    }
  }

  @AdminRoute(ERoles.ADMIN)
  @ApiResponse({
    status: 200,
    type: GetUserDto,
  })
  @AdminRoute(ERoles.ADMIN)
  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.userService.findUserById(id);
  }

  @AdminRoute(ERoles.ADMIN)
  @ApiResponse({
    status: 200,
    type: GetUserDto,
    isArray: true,
  })
  @Patch(':userId')
  updateUser(
    @Param('userId') userId: string,
    @Body() updateUserDto: UpdateUserDto
  ): Promise<User[]> {
    return this.userService.updateUser(userId, updateUserDto);
  }

  @ApiOperation({
    summary: 'Add user to company',
    description: 'Add user to company by id',
  })
  @ApiResponse({
    status: 200,
  })
  @AdminRoute(ERoles.ADMIN)
  @Patch(':userId/company')
  addUserToCompany(
    @Param('userId') userId: string,
    @Query('companyId') companyId: string
  ) {
    return this.userService.addUserToCompany(userId, companyId);
  }

  @AdminRoute(ERoles.SUPERADMIN)
  @Delete(':id')
  remove(@Param('id') id: string): Promise<number> {
    return this.userService.remove(id);
  }

  @ApiResponse({
    type: CreateTgUserResponseDto,
    status: 201,
  })
  @ApiResponse({
    status: 409,
    description: 'User already exist',
  })
  @Post('createTgUser')
  async createTgUser(@Body() createTgUserDto: CreateTgUserDto) {
    return this.userService.createTgUser(createTgUserDto);
  }
}
