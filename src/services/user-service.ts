import { Op } from "sequelize";
import { ClickModel, CountryModel, UserModel } from "../models";
import { UserAttributes } from "../models/user-model";

export async function clickUser(user: UserAttributes, click_count: number, country_code: string): Promise<any> {
    const country = await CountryModel.findOne({
        where: {
            code: country_code,
        },
    });

    if (!country) {
        return { message: "Country not found" };
    }

    const click = await ClickModel.create({
        user_id: user?.id,
        clicks: click_count,
        country_code: country_code,
    });

    if (click) {
        await CountryModel.update(
            {
                total_clicks: country.total_clicks + click_count,
            },
            {
                where: {
                    code: country_code,
                },
            }
        );

        if (user?.id) {
            await UserModel.update(
                {
                    clicks: user.clicks + click_count,
                },
                {
                    where: {
                        id: user?.id,
                    },
                }
            );
        }
    }

    return click;
}

export async function getUsers(): Promise<any> {
    return await UserModel.findAll({
        attributes: ["id", "user_name", "avatar", "twitter_id"],
        where: {
            twitter_id: {
                [Op.not]: null,
            },
        },
        order: [["clicks", "DESC"]],
    });
}
