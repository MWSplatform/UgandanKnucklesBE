import { ETimeString } from '../interfaces/model';
import moment, { Moment } from 'moment';

export enum EStartOf {
    Day = 'day',
    Hour = 'hour',
    Minute = 'minute',
}

export function convertDateToUTC(datetime: Date): moment.Moment {
    const m = moment(datetime);
    const utc = moment().utc().year(m.year()).month(m.month()).date(m.date()).hour(m.hour()).minute(m.minute()).second(m.second());
    return utc;
}

export const subtractTime = (time: ETimeString): moment.Moment => {
    switch (time) {
        case ETimeString.OneHour:
            return moment().subtract(1, 'hour');
        case ETimeString.OneDay:
            return moment().subtract(1, 'day');
        case ETimeString.SevenDay:
            return moment().subtract(7, 'day');
        case ETimeString.OneMonth:
            return moment().subtract(1, 'month');
        case ETimeString.ThreeMonth:
            return moment().subtract(3, 'month');
        default:
            return moment().subtract(1, 'year');
    }
};
