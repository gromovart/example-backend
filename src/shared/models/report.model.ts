import { JSONB, UUID, UUIDV4 } from 'sequelize';
import {
  Table,
  Column,
  Model,
  PrimaryKey,
  Default,
  ForeignKey,
  BelongsTo,
} from 'sequelize-typescript';
import { Request, User } from './';

@Table({
  timestamps: false,
})
export class Report extends Model {
  @Default(UUIDV4)
  @PrimaryKey
  @Column({ type: UUID })
  id: string;

  @Column({ type: JSONB })
  data: any;

  @ForeignKey(() => User)
  user_id: string;

  @BelongsTo(() => User)
  user: User;

  @ForeignKey(() => Request)
  request_id: string;

  @BelongsTo(() => Request)
  request: Request;
}
