import Axios from "axios";
import { promisify } from "util";
import { SocialAccount } from "../interfaces/social";
import { oauthConsumer, oauthConsumerDawae } from "../services/twitter-service";

export interface OAuthServiceType {
    service?: string;
    id?: string;
    name?: string;
    email?: string;
    avatar?: string;
}

export const verifyFacebookToken = async (accessToken: string): Promise<SocialAccount> => {
    const fields = "id, name, email, picture";
    const url = "https://graph.facebook.com/me";
    const params = { fields, access_token: accessToken };
    const response = await Axios.get(url, { params });
    const { id, name, email, picture } = response.data;
    return { id, name, email, picture: picture?.data?.url };
};

export const verifyGoogleToken = async (accessToken: string): Promise<SocialAccount> => {
    const url = "https://www.googleapis.com/oauth2/v3/tokeninfo";
    const params = { access_token: accessToken };
    const response = await Axios.get(url, { params });
    const { sub, name, email, picture } = response.data;
    return { picture, name, email, id: sub };
};

export const verifyTwitterToken = async (
    oauthToken: string,
    oauthTokenSecret: string,
    userId: string,
    is_dawae: boolean
): Promise<SocialAccount> => {
    const getInfoUser = await promisify(is_dawae ? oauthConsumerDawae.get.bind(oauthConsumerDawae) : oauthConsumer.get.bind(oauthConsumer))(
        `https://api.x.com/1.1/account/verify_credentials.json?include_email=true`,
        oauthToken,
        oauthTokenSecret
    );
    const getInfoUserJSON = JSON.parse(`${getInfoUser}`);

    const { id, name, screen_name, email, profile_image_url_https: picture } = getInfoUserJSON;
    return { picture, name, screen_name, email, id };
};
