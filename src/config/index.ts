import dotenv from "dotenv";

dotenv.config();

import { AppLogger as logger } from "../utils/logger";

export const NODE_ENV = process.env.NODE_ENV;
export const PORT = process.env.PORT;
export const DB_SSL = process.env.DB_SSL;

export const APP_HOST = process.env.APP_HOST || "0.0.0.0";
export const SERVER_URI = process.env.SERVER_URI;
export const CLIENT_URI = process.env.CLIENT_URI;

export const CRAWL_TOKEN_INTERVAL = process.env.CRAWL_TOKEN_INTERVAL;
export const CRAWL_PRICE_INTERVAL = process.env.CRAWL_PRICE_INTERVAL;
export const CRAWL_GECKO_INTERVAL = process.env.CRAWL_GECKO_INTERVAL;

export const UNI_BOT_URL = process.env.UNI_BOT_URL;
export const ETHERSCAN_URL = process.env.ETHERSCAN_URL;
export const API_KEY = process.env.API_KEY

export const DEXT_BOT_URL = process.env.DEXT_BOT_URL;
export const DEX_SCREENER_URL = process.env.DEX_SCREENER_URL;
export const GECKO_URL = process.env.GECKO_URL;
export const RAPID_API_KEY = process.env.RAPID_API_KEY;

export const TELEGRAM_URL = process.env.TELEGRAM_URL;
export const BOT_KEY = process.env.BOT_KEY
export const CHAT_ID = process.env.CHAT_ID

export const DB_URI = process.env.DB_URI;
export const DB_NAME = process.env.DB_NAME;

export const REDIS_HOST = process.env.REDIS_HOST;
export const REDIS_PORT = process.env.REDIS_PORT;
export const REDIS_PASS = process.env.REDIS_PASS;

export const CRAWL_TOKEN_TRENDING_INTERVAL = process.env.CRAWL_TOKEN_TRENDING_INTERVAL;
export const CRAWL_NEW_TOKEN_INTERVAL = process.env.CRAWL_NEW_TOKEN_INTERVAL;
export const CRAWL_RECENTLY_UPDATE_TOKEN_INTERVAL = process.env.CRAWL_RECENTLY_UPDATE_TOKEN_INTERVAL;
export const CRAWL_FEATURED_TOKEN_INTERVAL = process.env.CRAWL_FEATURED_TOKEN_INTERVAL;
export const CRAWL_FEED_INTERVAL = process.env.CRAWL_FEED_INTERVAL;
export const CRAWL_FDV_INTERVAL = process.env.CRAWL_FDV_INTERVAL;
export const CRAWL_TWEET_INTERVAL = process.env.CRAWL_TWEET_INTERVAL;
export const API_KEY_RETTIWT = process.env.API_KEY_RETTIWT;

export const ENDPOINT_URL = process.env.ENDPOINT_URL;

export const ACCOUNT_NAME = process.env.ACCOUNT_NAME;
export const CONTAINER_NAME = process.env.CONTAINER_NAME;
export const ACCOUNT_KEY = process.env.ACCOUNT_KEY;



export const CRAWL_WARPCAST_INTERVAL = process.env.CRAWL_WARPCAST_INTERVAL;
export const CRAWL_BLUESKY_INTERVAL = process.env.CRAWL_BLUESKY_INTERVAL;
export const CRAWL_MWS_TWITTER_INTERVAL = process.env.CRAWL_MWS_TWITTER_INTERVAL;
export const CRAWL_CHECK_REWARD_INTERVAL = process.env.CRAWL_CHECK_REWARD_INTERVAL;

export const CRAWL_MEME_SEO_INTERVAL = process.env.CRAWL_MEME_SEO_INTERVAL;
export const CRAWL_RESET_AND_UPGRADE_PLAN_INTERVAL = process.env.CRAWL_RESET_AND_UPGRADE_PLAN_INTERVAL;

export const S3_REGION = process.env.S3_REGION;
export const S3_BUCKET = process.env.S3_BUCKET;
export const S3_ACCESS_KEY_ID = process.env.S3_ACCESS_KEY_ID;
export const S3_SECRECT_KEY = process.env.S3_SECRECT_KEY;

export const JWT_SECRET = process.env.JWT_SECRET as string;
export const JWT_REFRESH_TOKEN_SECRET = process.env.JWT_REFRESH_TOKEN_SECRET as string;
export const JWT_RESET_PASSWORD_SECRET = process.env.JWT_RESET_PASSWORD_SECRET as string;
export const JWT_EXPIRED_IN = +(process.env.JWT_EXPIRED_IN || 30 * 60);
export const JWT_REFRESH_EXPIRED_IN = +(process.env.JWT_REFRESH_EXPIRED_IN || 30 * 24 * 60 * 60);
export const JWT_RESET_PASSWORD_EXPIRED_IN = +(process.env.JWT_RESET_PASSWORD_EXPIRED_IN || 10 * 60);

export const TELEGRAM_BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN;
export const TELEGRAM_REWARD_BOT_TOKEN = process.env.TELEGRAM_REWARD_BOT_TOKEN;
export const TELEGRAM_GROUP_ID = process.env.TELEGRAM_GROUP_ID;

export const PASSWORD_SALT = process.env.NODE_ENV === 'production' ? 10 : 1;

export const TWITTER_CONSUMER_KEY = process.env.TWITTER_CONSUMER_KEY;
export const TWITTER_CONSUMER_SECRET = process.env.TWITTER_CONSUMER_SECRET;
export const TWITTER_ACCESS_TOKEN = process.env.TWITTER_ACCESS_TOKEN;
export const TWITTER_ACCESS_TOKEN_SECRET = process.env.TWITTER_ACCESS_TOKEN_SECRET;

export const DISCORD_API_KEY = process.env.DISCORD_API_KEY;

export const POST_LEADERBOARD_DAILY = process.env.POST_LEADERBOARD_DAILY;
export const POST_LEADERBOARD_WEEKLY = process.env.POST_LEADERBOARD_WEEKLY;
export const POST_LEADERBOARD_MONTHLY = process.env.POST_LEADERBOARD_MONTHLY;
export const POST_MEME_RANDOM = process.env.POST_MEME_RANDOM;
export const POST_COMMUNITY_DETAIL = process.env.POST_COMMUNITY_DETAIL;
export const POST_TOKEN_INFO = process.env.POST_TOKEN_INFO;


export const NEXT_FIREBASE_PROJECT_ID = `${process.env.NEXT_FIREBASE_PROJECT_ID}`;
export const NEXT_FIREBASE_CLIENT_ID_ADMIN = `${process.env.NEXT_FIREBASE_CLIENT_ID_ADMIN}`;
export const NEXT_FIREBASE_PRIVATE_KEY_ADMIN = `${process.env.NEXT_FIREBASE_PRIVATE_KEY_ADMIN}`;
export const NEXT_FIREBASE_DATABASE_URL = `${process.env.NEXT_FIREBASE_DATABASE_URL}`;


export const NEXT_PUBLIC_FIREBASE_PROJECT_ID = `${process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID}`;
export const NEXT_PUBLIC_FIREBASE_API_KEY = `${process.env.NEXT_PUBLIC_FIREBASE_API_KEY}`;
export const NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN = `${process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN}`;
export const NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET = `${process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET}`;
export const NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID = `${process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID}`;
export const NEXT_PUBLIC_FIREBASE_APP_ID = `${process.env.NEXT_PUBLIC_FIREBASE_APP_ID}`;
export const NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID = `${process.env.NEXT_PUBLIC_FIREBASE_MEASUREMENT_ID}`;

export const APP_INSIGHT_CONNECTION_URL = process.env.APP_INSIGHT_CONNECTION_URL;

if (!DB_URI || !DB_NAME)
  logger.error("[ENV] Missing required env variables for database");
