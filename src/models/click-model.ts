import { BuildOptions, DataTypes, Model, Sequelize } from 'sequelize';

export interface ClickAttributes {
    id: number;
    user_id: number | null;
    country_code: string;
    clicks: number;
    created_at?: Date;
    deleted_at?: Date;
}

export interface ClickModel extends Model<ClickAttributes>, ClickAttributes {}
export class Click extends Model<ClickModel, ClickAttributes> {}

export type ClickStatic = typeof Model & {
    new (values?: object, options?: BuildOptions): ClickModel;
};

export function clickFactory(sequelize: Sequelize): ClickStatic {
    return <ClickStatic>sequelize.define(
        'clicks',
        {
            id: {
                type: DataTypes.INTEGER,
                autoIncrement: true,
                primaryKey: true,
            },
            user_id: {
                type: DataTypes.INTEGER,
                allowNull: true,
                defaultValue: null,
            },
            country_code: {
                type: DataTypes.STRING,
                allowNull: false,
            },
            clicks: {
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
            //         unique: false,
            //         fields: ['user_id'],
            //     },
            //     {
            //         unique: false,
            //         fields: ['country_code'],
            //     },
            // ],
            timestamps: false,
            tableName: 'clicks',
        }
    );
} 