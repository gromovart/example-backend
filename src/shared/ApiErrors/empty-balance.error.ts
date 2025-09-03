import { HttpException } from '@nestjs/common';

export class EmptyBalanceError extends HttpException {
  constructor() {
    super('Request balance exhausted', 402);
  }
}
