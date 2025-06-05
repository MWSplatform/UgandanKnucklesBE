import { BuildOptions, DataTypes, Model, Sequelize } from 'sequelize';

export interface InfoTokenAttributes {
    id: number;
    address: string;
    image?: string;
    website?: string;
    twitter?: string;
    telegram?: string;
    discord?: string;
    instagram?: string;
    facebook?: string;
    youtube?: string;
    tiktok?: string;
    created_at?: Date;
    deleted_at?: Date;
}

export interface InfoTokenModel extends Model<InfoTokenAttributes>, InfoTokenAttributes {}
export class InfoToken extends Model<InfoTokenModel, InfoTokenAttributes> {}

export type InfoTokenStatic = typeof Model & {
    new (values?: object, options?: BuildOptions): InfoTokenModel;
};

export function infoTokenFactory(sequelize: Sequelize): InfoTokenStatic {
    return <InfoTokenStatic>sequelize.define(
        'info_tokens',
        {
            id: {
                type: DataTypes.INTEGER,
                autoIncrement: true,
                primaryKey: true,
            },
            address: {
                type: DataTypes.STRING,
                allowNull: false,
            },
            image: {
                type: DataTypes.STRING,
                allowNull: true,
            },
            website: {
                type: DataTypes.STRING,
                allowNull: true,
            },
            twitter: {
                type: DataTypes.STRING,
                allowNull: true,
            },
            telegram: {
                type: DataTypes.STRING,
                allowNull: true,
            },
            discord: {
                type: DataTypes.STRING,
                allowNull: true,
            },
            instagram: {
                type: DataTypes.STRING,
                allowNull: true,
            },
            facebook: {
                type: DataTypes.STRING,
                allowNull: true,
            },
            youtube: {
                type: DataTypes.STRING,
                allowNull: true,
            },
            tiktok: {
                type: DataTypes.STRING,
                allowNull: true,
            },
            created_at: {
                type: DataTypes.DATE,
                allowNull: true,
                defaultValue: null,
            },
            deleted_at: {
                type: DataTypes.DATE,
                allowNull: true,
                defaultValue: null,
            }
        },
        {
            // indexes: [
            //     {
            //         unique: true,
            //         fields: ['address'],
            //     },
            // ],
            timestamps: false,
            tableName: 'info_tokens',
        }
    );
} 