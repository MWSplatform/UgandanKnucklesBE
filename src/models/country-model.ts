import { BuildOptions, DataTypes, Model, Sequelize } from 'sequelize';

export interface CountryAttributes {
    code: string;
    name: string;
    total_clicks: number;
    created_at?: Date;
}

export interface CountryModel extends Model<CountryAttributes>, CountryAttributes {}
export class Country extends Model<CountryModel, CountryAttributes> {}

export type CountryStatic = typeof Model & {
    new (values?: object, options?: BuildOptions): CountryModel;
};

export function countryFactory(sequelize: Sequelize): CountryStatic {
    return <CountryStatic>sequelize.define(
        'countries',
        {
            code: {
                type: DataTypes.STRING,
                allowNull: false,
                primaryKey: true,
            },
            name: {
                type: DataTypes.STRING,
                allowNull: false,
            },
            total_clicks: {
                type: DataTypes.INTEGER,
                allowNull: false,
                defaultValue: 0,
            },
            created_at: {
                type: DataTypes.DATE,
                allowNull: true,
                defaultValue: new Date(),
            },
        },
        {
            // indexes: [
            //     {
            //         unique: true,
            //         fields: ['code'],
            //     },
            // ],
            timestamps: false,
            tableName: 'countries',
        }
    );
} 