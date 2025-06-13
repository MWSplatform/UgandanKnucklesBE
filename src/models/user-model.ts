import { BuildOptions, DataTypes, Model, Sequelize } from 'sequelize';

export interface UserAttributes {
    id: number;
    user_name: string;
    name: string;
    password: string;
    email?: string;
    twitter_id: string;
    country_code: string;
    avatar: string;
    clicks: number;
    created_at?: Date;
    deleted_at?: Date;
}

export interface UserModel extends Model<UserAttributes>, UserAttributes {}
export class User extends Model<UserModel, UserAttributes> {}

export type UserStatic = typeof Model & {
    new (values?: object, options?: BuildOptions): UserModel;
};

export function userFactory(sequelize: Sequelize): UserStatic {
    return <UserStatic>sequelize.define(
        'users',
        {
            id: {
                type: DataTypes.INTEGER,
                autoIncrement: true,
                primaryKey: true,
            },
            user_name: {
                type: DataTypes.STRING,
                allowNull: false,
            },
            name: {
                type: DataTypes.STRING,
                allowNull: true,
            },
            password: {
                type: DataTypes.STRING,
                allowNull: false,
            },
            email: {
                type: DataTypes.STRING,
                allowNull: true,
                defaultValue: null,
            },
            twitter_id: {
                type: DataTypes.STRING,
                allowNull: true,
            },
            country_code: {
                type: DataTypes.STRING,
                allowNull: false,
            },
            avatar: {
                type: DataTypes.STRING,
                allowNull: true,
            },
            clicks: {
                type: DataTypes.INTEGER,
                allowNull: false,
                defaultValue: 0,
            },
            deleted_at: {
                type: DataTypes.DATE,
                allowNull: true,
                defaultValue: null,
            },
        },
        {
            // indexes: [
            //     {
            //         unique: true,
            //         fields: ['email'],
            //     },
            //     {
            //         unique: true,
            //         fields: ['twitter_id'],
            //     },
            //     {
            //         unique: false,
            //         fields: ['country_code'],
            //     },
            // ],
            timestamps: false,
            tableName: 'users',
        }
    );
} 