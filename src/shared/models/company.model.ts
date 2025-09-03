import { INTEGER, STRING, UUID, UUIDV4 } from 'sequelize';
import {
  Table,
  Column,
  Model,
  PrimaryKey,
  Default,
  HasMany,
} from 'sequelize-typescript';
import { User } from './';

@Table({
  timestamps: false,
  tableName: 'Companies',
})
export class Company extends Model {
  @Default(UUIDV4)
  @PrimaryKey
  @Column({ type: UUID })
  id: string;

  @Column({ type: STRING })
  name: string;

  @Column({ type: INTEGER })
  balance: number;

  @HasMany(() => User, { as: 'user' })
  user: User;
}
