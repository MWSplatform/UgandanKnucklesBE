import { BuildOptions, Model, Sequelize } from 'sequelize';
import { DB_NAME, DB_URI } from '../config';
import { AppLogger as logger } from '../utils/logger';

import sendLog from '../utils/slack-bot';
import { infoTokenFactory } from './info-token-model';
import { userFactory } from './user-model';
import { refreshTokenFactory } from './refresh-token-model';
import { countryFactory } from './country-model';
import { clickFactory } from './click-model';

export const sequelize = new Sequelize(DB_URI + '/' + DB_NAME, {
    logging: false,
    dialect: 'postgres',
    // dialectOptions: DB_SSL == 'true'
    //     ? {
    //           ssl: {
    //               require: true,
    //           },
    //       }
    //     : {},
    // dialectOptions: {
    //     ssl: {
    //       require: true,
    //       rejectUnauthorized: false
    //     }
    //   }
});

export type StaticModel = typeof Model & {
    new (values?: object, options?: BuildOptions): Model;
};

export const InfoTokenModel = infoTokenFactory(sequelize);
export const UserModel = userFactory(sequelize);
export const RefreshTokenModel = refreshTokenFactory(sequelize);
export const CountryModel = countryFactory(sequelize);
export const ClickModel = clickFactory(sequelize);


export async function initDatabase(): Promise<void> {
    try {
        await sequelize.authenticate();
        await sequelize.sync({
            // force: !!process.env.RESET_DB, // Drop DB then init tables again. Turn it on when needed
        });

        logger.log('Connection has been established successfully.');
    } catch (error: any) {
        logger.error('[Error] Unable to connect to the database:', error.stack);
        sendLog({ msg: "[Error] Unable to connect to the database", err: error});
        throw error;
    }
}
