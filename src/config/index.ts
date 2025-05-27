import dotenv from "dotenv";

dotenv.config();

import { AppLogger as logger } from "../utils/logger";

export const NODE_ENV = process.env.NODE_ENV;
export const PORT = process.env.PORT;
export const DB_SSL = process.env.DB_SSL;

export const APP_HOST = process.env.APP_HOST || "0.0.0.0";
export const SERVER_URI = process.env.SERVER_URI;
export const CLIENT_URI = process.env.CLIENT_URI;

export const API_KEY = process.env.API_KEY;

export const DB_URI = process.env.DB_URI;
export const DB_NAME = process.env.DB_NAME;
export const CRAWL_FEED_INTERVAL = process.env.CRAWL_FEED_INTERVAL;

export const REDIS_HOST = process.env.REDIS_HOST;
export const REDIS_PORT = process.env.REDIS_PORT;
export const REDIS_PASS = process.env.REDIS_PASS;

export const JWT_SECRET = process.env.JWT_SECRET as string;
export const JWT_REFRESH_TOKEN_SECRET = process.env.JWT_REFRESH_TOKEN_SECRET as string;
export const JWT_RESET_PASSWORD_SECRET = process.env.JWT_RESET_PASSWORD_SECRET as string;
export const JWT_EXPIRED_IN = +(process.env.JWT_EXPIRED_IN || 30 * 60);
export const JWT_REFRESH_EXPIRED_IN = +(process.env.JWT_REFRESH_EXPIRED_IN || 30 * 24 * 60 * 60);
export const JWT_RESET_PASSWORD_EXPIRED_IN = +(process.env.JWT_RESET_PASSWORD_EXPIRED_IN || 10 * 60);

export const TWITTER_CONSUMER_KEY = process.env.TWITTER_CONSUMER_KEY;
export const TWITTER_CONSUMER_SECRET = process.env.TWITTER_CONSUMER_SECRET;
export const APP_INSIGHT_CONNECTION_URL = process.env.APP_INSIGHT_CONNECTION_URL;

export const PASSWORD_SALT = process.env.NODE_ENV === 'production' ? 10 : 1;

if (!DB_URI || !DB_NAME)
  logger.error("[ENV] Missing required env variables for database");
