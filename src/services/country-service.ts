import { Op } from 'sequelize';
import { ClickModel, CountryModel } from '../models';
import { getCountries } from 'node-countries'

export async function getLeaderboard(): Promise<any> {
    const leaderboard = await CountryModel.findAll({
        attributes: ['code', 'name', 'total_clicks'],
        order: [
            ['total_clicks', 'DESC'],
        ],
    });
    return leaderboard;
}

export async function createCountries(): Promise<any> {
    const countries = getCountries();
    
    for (const country of countries) {
        await CountryModel.create({
            code: country.alpha2,
            name: country.name,
            // flag: `flag-icon-${country.alpha2.toLowerCase()}`,
        });
    }
}

export async function getCountryCps(country_code: string): Promise<any> {
    const country = await CountryModel.findOne({
        where: {
            code: country_code,
        },
    });
    if (!country) {
        return { message: 'Country not found' };
    }
    const currentDate = new Date();
    const startOfDay = new Date(currentDate.setHours(0, 0, 0, 0));
    const endOfDay = new Date(currentDate.setHours(23, 59, 59, 999));
    const totalClicks = await ClickModel.count({
        where: {
            country_code: country_code,
            // created_at: {
            //     [Op.between]: [startOfDay, endOfDay],
            // },
        },
    });
    console.log(totalClicks, 'totalClicks');
    const cps = totalClicks / (endOfDay.getTime() - startOfDay.getTime());
    return cps;
}
