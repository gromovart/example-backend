import { TEXT, UUID, UUIDV4 } from 'sequelize';
import {
  Table,
  Column,
  Model,
  PrimaryKey,
  Default,
  HasOne,
} from 'sequelize-typescript';
import { User } from './user.model';

@Table({
  timestamps: false,
})
export class ApiKey extends Model {
  @Default(UUIDV4)
  @PrimaryKey
  @Column({ type: UUID })
  id: string;

  @Column({ type: TEXT })
  value: string;

  @HasOne(() => User)
  user: User;
}
