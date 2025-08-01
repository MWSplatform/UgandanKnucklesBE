import oauth from "oauth";
require("dotenv").config();
import { TWITTER_CONSUMER_KEY, TWITTER_CONSUMER_SECRET } from "../config";

// Create OAuth client
export const oauthConsumer = new oauth.OAuth(
    "https://api.x.com/oauth/request_token",
    "https://api.x.com/oauth/access_token",
    process.env.TWITTER_CONSUMER_KEY,
    process.env.TWITTER_CONSUMER_SECRET,
    "1.0A",
    null,
    "HMAC-SHA1"
);

export const oauthConsumerDawae = new oauth.OAuth(
    "https://api.x.com/oauth/request_token",
    "https://api.x.com/oauth/access_token",
    process.env.TWITTER_CONSUMER_KEY_DAWAE,
    process.env.TWITTER_CONSUMER_SECRET_DAWAE,
    "1.0A",
    null,
    "HMAC-SHA1"
);

// export async function requestToken(community_id: number) {
//     const { oauthToken, oauthTokenSecret }: any = await getRequestToken();

//     await OauthTokenTwitterModel.upsert(
//         { community_id, oauth_token: oauthToken, oauth_token_secret: oauthTokenSecret, deleted_at: null },
//         { conflictFields: ["community_id"] }
//     );
//     return `https://api.x.com/oauth/authorize?oauth_token=${oauthToken}`;
// }

//
export async function getRequestToken() {
    return new Promise((resolve, reject) => {
        oauthConsumer.getOAuthRequestToken({ oauth_callback: "oob" }, (error, oauthToken, oauthTokenSecret) => {
            if (error) {
                reject(error);
            } else {
                resolve({ oauthToken, oauthTokenSecret });
            }
        });
    });
}

export interface TwitterAccessToken {
    accessToken: string;
    accessSecret: string;
}

export function getAccessToken(oauthToken: string, oauthTokenSecret: string, verifier: string, is_dawae: boolean): Promise<TwitterAccessToken> {
    return new Promise((resolve, reject) => {
        if (is_dawae) {
            oauthConsumerDawae.getOAuthAccessToken(
            oauthToken,
            oauthTokenSecret,
            verifier,
            (error, accessToken, accessSecret) => {
                if (error) {
                    reject(error);
                } else {
                    resolve({ accessToken, accessSecret });
                }
            });
        } else {
            oauthConsumer.getOAuthAccessToken(
                oauthToken,
                oauthTokenSecret,
                verifier,
                (error, accessToken, accessSecret) => {
                    if (error) {
                        reject(error);
                    } else {
                        resolve({ accessToken, accessSecret });
                    }
                }
            );
        }
    });
}
