import { ENUM, STRING, TEXT, UUID, UUIDV4 } from 'sequelize';
import {
  Table,
  Column,
  Model,
  PrimaryKey,
  Default,
  HasMany,
  ForeignKey,
  BelongsTo,
} from 'sequelize-typescript';
import { Report, Company, ApiKey } from './';

@Table({
  timestamps: false,
})
export class User extends Model {
  @Default(UUIDV4)
  @PrimaryKey
  @Column({ type: UUID })
  id: string;

  @Column({ type: STRING, allowNull: true })
  email: string;

  @Column({ type: STRING, allowNull: true })
  password_hash: string;

  @Column({ type: ENUM('user', 'admin', 'superadmin'), allowNull: false })
  role: string;

  @Column({ type: STRING, allowNull: false })
  name: string;

  @ForeignKey(() => Company)
  company_id: string;

  @BelongsTo(() => Company)
  company: Company;

  @HasMany(() => Report, { as: 'reports' })
  reports: Report;

  @ForeignKey(() => ApiKey)
  api_key_id: string;

  @BelongsTo(() => ApiKey)
  apiKey: ApiKey;

  @Column({ type: TEXT, allowNull: true })
  tg_id: string;
}
