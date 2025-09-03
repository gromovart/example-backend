import { Injectable } from '@nestjs/common';
import { User } from '../../../models';
import { AuthService } from '../../../../domains/auth/services/auth.service';
import { ERoles } from '../../../interfaces/role.types';
import { ConfigService } from '@nestjs/config';
import {
  SUPERADMIN_EMAIL,
  SUPERADMIN_NAME,
  SUPERADMIN_PASSWORD,
} from '../../../../constants';

@Injectable()
export class SeedService {
  private readonly superadminData = {
    email: this.configService.get(SUPERADMIN_EMAIL),
    password: this.configService.get(SUPERADMIN_PASSWORD),
    name: this.configService.get(SUPERADMIN_NAME),
    role: ERoles.SUPERADMIN,
  };

  constructor(private readonly configService: ConfigService) {}

  async seed(): Promise<void> {
    const hasSuperAdmin = await User.findOne({
      where: {
        role: ERoles.SUPERADMIN,
      },
    });
    if (!hasSuperAdmin) {
      await this.seedDefaultSuperadmin();
    }
  }

  async seedDefaultSuperadmin(): Promise<void> {
    const passwordHash = await AuthService.hashPassword(
      this.superadminData.password
    );
    await User.create({ ...this.superadminData, password_hash: passwordHash });
  }
}
