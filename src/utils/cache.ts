import { createClient, RedisClientType } from "redis";
import moment from "moment";
import { REDIS_HOST, REDIS_PASS, REDIS_PORT } from "../config";
import { AppLogger as logger } from "./logger";
import sendLog from "./slack-bot";
import { trackError } from "../config/monitor";

export const OneMonth = 30 * 24 * 60 * 60;
export const OneDay = 24 * 60 * 60;
export const OneHour = 60 * 60;
export const FifteenMinutes = 15 * 60;
export const TenMinutes = 10 * 60;
export const FiveMinutes = 5 * 60;
export const Minute = 60;
export const HalfMinute = 30;

export enum CACHE_NAMESPACE {
    Community = "Community-",
    CommunitySeo = "CommunitySeo-",
    Score = "Score-",
    MemeSeo = 'MemeSeo-',
    Networks = 'Networks-',
    Contests = 'Contests-',
    ScoreCommunity = 'ScoreCommunity-',
    AvatarPfp = 'AvatarPfp-',
    Stickers = 'Stickers-',
    DetailContest = 'DetailContest-',
    ContestOfCommunity = 'ContestOfCommunity-',
    DetailMeme = 'DetailMeme-',
    MemesOfCommunity = 'MemesOfCommunity-',
    Me = 'Me-',
    Memes = 'Memes-'
}

export function formatKeyDate(date: moment.Moment): string {
    return date.format("YYYY-MM-DD");
}

export function formatKeyDateTime(datetime: moment.Moment): string {
    return datetime.format("YYYY-MM-DD-HH:mm:ss");
}

export async function cleanCache(nameSpace: CACHE_NAMESPACE) {
    await RedisCacheService.getInstance()?.cleanWithNamespace(nameSpace);
}

export async function cleanCacheWithKey(nameSpace: CACHE_NAMESPACE, keyCache: string) {
    await RedisCacheService.getInstance()?.cleanWithKey(nameSpace, keyCache);
}

export async function cleanCachesSystem() {
    return await RedisCacheService.getInstance()?.cleanCachesSystem();
}
export class RedisCacheService {
    private constructor() {
        this.myCache = createClient({
            socket: {
                host: REDIS_HOST,
                port: +REDIS_PORT,
            },
            password: REDIS_PASS,
        });

        this.myCache.connect().catch((error) => {
            trackError(error);
            logger.error(`[Error] Failed to connect redis server`, error.message);
            sendLog({ msg: `[Error] Failed to connect redis server:` + error.message });
        });

        this.myCache.on("error", (error) => {
            trackError(error);
            logger.error(`[Error] Got an error on redis`, error.message);
            sendLog({ msg: `[Error] Got an error on redis: ` + error.message, err: error });
        });
    }

    public static getInstance(): RedisCacheService {
        if (!RedisCacheService.instance) {
            try {
                RedisCacheService.instance = new RedisCacheService();
            } catch (error: any) {
                trackError(error);

                logger.error(`[Error] Failed to create redis instance`, error.message);
                sendLog({ msg: `[Error] Failed to create redis instance:` + error.message });
                return;
            }
        }

        return RedisCacheService.instance;
    }

    public async get(namespace: CACHE_NAMESPACE, key: string): Promise<any> {
        try {
            if (!this.myCache.isReady) return;

            const cacheKey = `${namespace}${key}`;
            const data = await this.myCache.get(cacheKey);
            return JSON.parse(data);
        } catch (err) {
            logger.error(`Cache error while performing GET ${namespace}${key}`, err);
            return null;
        }
    }

    public async set(namespace: CACHE_NAMESPACE, key: string, data: any, expiresInSec?: number): Promise<any> {
        try {
            if (!this.myCache.isReady) return;

            const cacheKey = `${namespace}${key}`;
            const result = await this.myCache.set(cacheKey, JSON.stringify(data));
            if (expiresInSec) {
                await this.myCache.expire(cacheKey, expiresInSec);
            }
            return result;
        } catch (err) {
            logger.error(`Cache error while performing SET ${namespace}${key}`, err);
            return data;
        }
    }

    public async cleanWithNamespace(namespace: CACHE_NAMESPACE): Promise<any> {
        try {
            if (!this.myCache.isReady) return;
            const allKeys = await this.myCache.keys("*");
            // const userKeys = allKeys.filter((key) => `/^${namespace}-/.test(key)`);
            const userKeys = allKeys.filter((key) => key.includes(`${namespace}`));
            for (const userKey of userKeys) {
                await this.myCache.del(userKey);
            }
        } catch (err) {
            logger.error(`Cache error while performing CLEAN ${namespace}`, err);
            return null;
        }
    }

    public async cleanWithKey(namespace: CACHE_NAMESPACE, keyCache: string): Promise<any> {
        try {
            console.log("namespac----->", namespace);
            
            if (!this.myCache.isReady) return;
            const allKeys = await this.myCache.keys("*");
            console.log("allKeys", allKeys);
            console.log("`${namespace}${keyCache}`", `${namespace}${keyCache}`);
            
            
            const userKeys = allKeys.filter((key) => key.includes(`${namespace}${keyCache}`));
            console.log("userKeys", userKeys);

            for (const userKey of userKeys) {
                await this.myCache.del(userKey);
            }
        } catch (err) {
            logger.error(`Cache error while performing CLEAN ${namespace}`, err);
            return null;
        }
    }

    public async cleanCachesSystem(): Promise<any> {
        try {
            if (!this.myCache.isReady) return;
            const allKeys = await this.myCache.keys("*");
            console.log("allKeys", allKeys);
            for (const key of allKeys) {
                await this.myCache.del(key);
            }
            logger.log('Clean cache system success!')
            return allKeys;
        } catch (err) {
            logger.error(`Clean cache system erro`, err);
            return null;
        }
    }

    public async flushAll(): Promise<void> {
        try {
            if (this.myCache.isReady) await this.myCache.FLUSHALL();
        } catch (err) {
            logger.error(`Cache error while flush cache`);
            throw err;
        }
    }

    private static instance: RedisCacheService;

    private myCache: RedisClientType;
}
