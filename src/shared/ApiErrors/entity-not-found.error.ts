import { NotFoundException } from '@nestjs/common';

export class EntityNotFoundError extends NotFoundException {
  constructor() {
    super('Entity not found');
  }
}
