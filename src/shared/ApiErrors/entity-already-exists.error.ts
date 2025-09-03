import { ConflictException } from '@nestjs/common';

export class EntityAlreadyExistsError extends ConflictException {
  constructor(entityName: string) {
    super(`${entityName} already exists!`);
  }
}
