import { STRING, TEXT, UUID, UUIDV4 } from 'sequelize';
import {
  Table,
  Column,
  Model,
  PrimaryKey,
  Default,
  ForeignKey,
  BelongsTo,
  HasOne,
} from 'sequelize-typescript';
import { User } from './user.model';
import { Report } from './report.model';

@Table({
  timestamps: false,
})
export class Request extends Model {
  @Default(UUIDV4)
  @PrimaryKey
  @Column({ type: UUID })
  id: string;

  @Column({ type: STRING })
  type: string;

  @Column({ type: TEXT })
  target_wallet: string;

  @ForeignKey(() => User)
  user_id: string;

  @BelongsTo(() => User)
  user: User;

  @Column({ type: TEXT, allowNull: true })
  trace_id?: string;

  @HasOne(() => Report)
  report: Report;
}
