import { FastifyInstance, FastifyPluginOptions } from "fastify";
import Joi from "joi";
import { verifyAccessToken } from "../../middlewares/authentication-middleware";
import { getBasedSchema } from "../v1/schema";
import { AuthenticationController } from "../../controllers";

export default function routes(
    fastify: FastifyInstance,
    opts: FastifyPluginOptions,
    done: (err?: Error) => void
): void {
    const basedSchema = (includeSecurity = true) => getBasedSchema("Authentication", includeSecurity);
  
    fastify.get(
        "/me",
        {
            schema: {
                ...basedSchema(true),
                summary: "Get me",
            },
            preHandler: verifyAccessToken,
        },
        AuthenticationController.getMe
    );

    fastify.post(
        '/logout',
        {
            schema: {
                ...basedSchema(),
                summary: 'Logout',
                body: Joi.object({
                    refresh_token: Joi.string().required(),
                }).required(),
            },
            preHandler: verifyAccessToken,
        },
        AuthenticationController.logout
    );

    fastify.post(
        '/refresh-token',
        {
            schema: {
                ...basedSchema(),
                summary: 'refresh token',
                body: Joi.object({
                    refresh_token: Joi.string().required(),
                }).required(),
            },
        },
        AuthenticationController.refreshToken
    );

    fastify.post(
        '/login-by-twitter',
        {
            schema: {
                ...basedSchema(false),
                body: Joi.object({
                    email: Joi.string().allow(''),
                    user_name: Joi.string().required(),
                    name: Joi.string().allow(''),
                    avatar: Joi.string().required(),
                    twitter_id: Joi.string().required(),
                    country_code: Joi.string().allow('').allow(null),
                }).required(),
            },
        },
        AuthenticationController.loginByTwitter
    );

    fastify.get(
        '/authorization-twitter',
        {
            schema: {
                ...basedSchema(false),
                querystring: Joi.object({
                    is_dawae: Joi.boolean(),
                }).required(),
                summary: 'Get Twitter authorization',
            },
        },
        AuthenticationController.authorizationTwitter
    );


    fastify.post(
        '/get-info-twitter',
        {
            schema: {
                ...basedSchema(false),
                body: Joi.object({
                    oauthToken: Joi.string().required(),
                    oauthVerifier: Joi.string().required(),
                    is_dawae: Joi.boolean(),
                }).required(),
            },
        },
        AuthenticationController.getInfoTwitter
    );

    done();
}
