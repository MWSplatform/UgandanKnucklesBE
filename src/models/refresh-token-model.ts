import { BuildOptions, DataTypes, Model, Sequelize } from "sequelize";

export interface RefreshAttributes {
    id: number;
    user_id: number;
    refresh_token: string;
    user_agent: string;
    created_at?: Date;
    updated_at?: Date;
}

export interface RefreshModel extends Model<RefreshAttributes>, RefreshAttributes {}
export class Refresh extends Model<RefreshModel, RefreshAttributes> {}

export type RefreshStatic = typeof Model & {
    new (values?: object, options?: BuildOptions): RefreshModel;
};

export function refreshTokenFactory(sequelize: Sequelize): RefreshStatic {
    return <RefreshStatic>sequelize.define(
        "refresh_tokens",
        {
            id: {
                type: DataTypes.INTEGER,
                autoIncrement: true,
                primaryKey: true,
            },
            user_id: {
                type: DataTypes.INTEGER,
                allowNull: false,
            },
            refresh_token: {
                type: DataTypes.STRING,
                allowNull: false,
            },
            user_agent: {
                type: DataTypes.STRING,
                allowNull: false,
            },
        },
        {
            // indexes: [
            //     {
            //         unique: true,
            //         fields: ['refresh_token'],
            //     },
            // ],
            timestamps: true,
            createdAt: "created_at",
            updatedAt: "updated_at",
            tableName: "refresh_tokens",
        }
    );
}
