import axios from "axios";
import { FastifyReply } from "fastify";
import HttpStatus from "http-status";
import queryString from 'query-string';
import { LoginByOAuthPayload, ResponseRequestToken } from "../interfaces/authentication";
import { RequestWithUser } from "../interfaces/request";
import { AuthService, OauthService, TwitterService } from "../services";
import { oauthConsumer } from "../services/twitter-service";
import * as JWT from "../utils/jwt";

export async function getMe(request: RequestWithUser, reply: FastifyReply): Promise<void> {
    console.log('getMe');
    let user;
    const token = await JWT.getToken(request);
    console.log("token---------------->", token);
    
    if (token) {
      user = await JWT.verifyAccessToken(token);
    }

    reply.code(HttpStatus.OK).send(await AuthService.getMe(user?.id));
}

export async function logout(request: RequestWithUser, reply: FastifyReply): Promise<void> {
    const { refresh_token } = request.body;
    reply.code(HttpStatus.OK).send(await AuthService.logout(refresh_token, request.user.id));
}

export async function refreshToken(request: RequestWithUser, reply: FastifyReply): Promise<void> {
    const { refresh_token } = request.body;
    reply.code(HttpStatus.OK).send(await AuthService.refreshToken(refresh_token));
}

export async function loginByTwitter(request: RequestWithUser, reply: FastifyReply): Promise<any> {
    const { email, user_name, twitter_id, avatar, country_code } = request.body;
    const user_agent = request.headers['user-agent'];
    reply.code(HttpStatus.OK).send(await AuthService.loginByTwitter(email, user_name, twitter_id, avatar, user_agent, country_code));
}

export async function authorizationTwitter(request: RequestWithUser, reply: FastifyReply): Promise<any> {
    console.log('authorizationTwitter', process.env.TWITTER_CONSUMER_KEY, process.env.TWITTER_CONSUMER_SECRET);
    const responseOAuthRequestToken: ResponseRequestToken = await new Promise((resolve, reject) => {
        oauthConsumer.getOAuthRequestToken(function (error, oauthRequestToken, oauthRequestTokenSecret) {
            return error ? reject(new Error('Error getting OAuth request token')) : resolve({ oauthRequestToken, oauthRequestTokenSecret });
        });
    });

    const { oauthRequestToken } = responseOAuthRequestToken;
    const urlRedirectToTwitter = `https://api.x.com/oauth/authorize?oauth_token=${oauthRequestToken}`;

    reply.code(200).send(urlRedirectToTwitter);
}

export async function getInfoTwitter(request: RequestWithUser, reply: FastifyReply): Promise<any> {
    const { oauthToken, oauthVerifier } = request.body as LoginByOAuthPayload;
    console.log(oauthToken, oauthVerifier, 'oauthToken, oauthVerifier');
    
    // Use the OAuth consumer to get access token
    const { accessToken, accessSecret } = await TwitterService.getAccessToken(oauthToken, oauthToken, oauthVerifier);
    console.log(accessToken, accessSecret, 'accessToken, accessSecret');

    const account = await OauthService.verifyTwitterToken(
        accessToken,
        accessSecret,
        '' // We'll get the user_id from the verify_credentials call
    );

    const userAgent: string = request.headers['user-agent'];

    const { picture, name, screen_name, email, id } = account;
    reply.code(200).send({
        picture, name, screen_name, email, id
    });
}
