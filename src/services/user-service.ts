import { Op } from "sequelize";
import { ClickModel, CountryModel, UserModel } from "../models";
import { UserAttributes } from "../models/user-model";

export async function clickUser(user_id: number, click_count: number, country_code: string): Promise<any> {
    try {
        console.log(" user_id, click_count, country_code", user_id, click_count, country_code);
        const country = await CountryModel.findOne({
            where: {
                code: country_code,
            },
        });
    
        if (!country) {
            return { message: "Country not found" };
        }
    
        const click = await ClickModel.create({
            user_id: user_id || null,
            clicks: click_count,
            country_code: country_code,
        });
    
        console.log(click, 'click-------->');
        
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
    
            if (user_id) {
                await UserModel.increment(
                    {
                        clicks: click_count,
                    },
                    {
                        where: {
                            id: user_id,
                        },
                    }
                );
            }
        }
    
        return click;
    } catch (error) {
        console.log("error----------------------------->", error);
        // logger.error(error);
        throw error;
    }
}

export async function getUsers(): Promise<any> {
    return await UserModel.findAll({
        attributes: ["id", "user_name", "avatar", "twitter_id", "clicks", "country_code", "name"],
        where: {
            twitter_id: {
                [Op.not]: null,
            },
        },
        order: [["clicks", "DESC"]],
    });
}
