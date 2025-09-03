import { CanActivate, ExecutionContext, Injectable } from '@nestjs/common';
import { Observable } from 'rxjs';
import { ApiKey, Company, User } from '../shared/models';
import { ApiKeyNotProvidedError } from '../shared/ApiErrors/api-key-not-provided.error';
import { EmptyBalanceError } from '../shared/ApiErrors/empty-balance.error';
import { IncorrectApiKeyError } from '../shared/ApiErrors/incorrect-api-key.error';

@Injectable()
export class ApiKeyGuard implements CanActivate {
  canActivate(
    context: ExecutionContext
  ): boolean | Promise<boolean> | Observable<boolean> {
    const request = context.switchToHttp().getRequest();
    const apiKey = request.headers['api-key'];
    if (!apiKey) {
      throw new ApiKeyNotProvidedError();
    }
    return ApiKeyGuard.checkUserToken(apiKey);
  }

  static async checkUserToken(apiKey: string) {
    const usersApiKey = await ApiKey.findOne({
      where: {
        value: apiKey,
      },
      include: [
        {
          model: User,
          include: [
            {
              model: Company,
              attributes: ['balance'],
            },
          ],
        },
      ],
    });
    if (!usersApiKey) {
      throw new IncorrectApiKeyError();
    }
    if (
      !usersApiKey.user.company.balance ||
      usersApiKey.user.company.balance <= 0
    ) {
      throw new EmptyBalanceError();
    }
    return true;
  }
}
