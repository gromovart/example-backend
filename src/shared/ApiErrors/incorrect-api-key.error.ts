import { BadRequestException } from '@nestjs/common';

export class IncorrectApiKeyError extends BadRequestException {
  constructor() {
    super('API key is incorrect');
  }
}
