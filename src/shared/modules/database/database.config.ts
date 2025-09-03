import { SequelizeModuleOptions } from '@nestjs/sequelize';
import * as models from '../../models';

const config = {
  ssl: {
    require: true,
    rejectUnauthorized: false,
  },
};
export const sequelizeConfig: SequelizeModuleOptions = {
  dialect: 'postgres',
  /* only for staging */
  dialectOptions: process.env.POSTGRES_LOCAL ? {} : config,
  /**/
  host: process.env.POSTGRES_HOST!,
  port: +process.env.POSTGRES_PORT!,
  username: process.env.POSTGRES_USER!,
  password: process.env.POSTGRES_PASSWORD!,
  database: process.env.POSTGRES_DB!,
  models: Object.values(models),
  synchronize: true,
  sync: { force: true },
};
