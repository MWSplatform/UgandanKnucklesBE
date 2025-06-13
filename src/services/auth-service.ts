import bcryptjs from "bcryptjs";
import httpStatus from "http-status";
import ApiError from "../classes/api-error";
import { PASSWORD_SALT } from "../config";
import { RefreshTokenModel, UserModel } from "../models";
import { UserAttributes } from "../models/user-model";
import * as JWT from "../utils/jwt";
import { RedisCacheService } from "utils/cache";

export async function login(email: string, password: string, user_agent: string) {
    let user;
    try {
        user = await UserModel.findOne({ where: { email, deleted_at: null } });

        if (!user) throw new ApiError(httpStatus.UNAUTHORIZED, "EMAIL_OR_PASSWORD_INCORRECT");

        const isValidPassword = await bcryptjs.compare(password, user.password);
        if (!isValidPassword) throw new ApiError(httpStatus.UNAUTHORIZED, "EMAIL_OR_PASSWORD_INCORRECT");

        return createTokens(user, user_agent);
    } catch (error) {
        return error;
    }
}

export async function logout(refresh_token: string, user_id: number) {
    try {
        const result = await RefreshTokenModel.destroy({ where: { refresh_token, user_id } });
        if (!result) throw new ApiError(httpStatus.FORBIDDEN, "INVALID_TOKEN");
        return result;
    } catch (error) {
        console.log(error);
        return error;
    }
}

export async function getMe(user_id: number) {
    let user = await UserModel.findOne({
        where: { id: user_id, deleted_at: null },
        attributes: [
            "id",
            "user_name",
            "name",
            "avatar",
            "email",
            "twitter_id",
            "clicks",
            "country_code",
        ],
    });
    if (!user) throw new ApiError(httpStatus.FORBIDDEN, "User not exists");
    return user;
}

export async function createTokens(user: UserAttributes, user_agent: string): Promise<any> {
    const payload = {
        id: user.id,
        permissions: [user.twitter_id],
    };

    const [accessToken, refreshToken] = await Promise.all([
        JWT.createAccessToken(payload),
        JWT.createRefreshToken(payload),
    ]);

    await RefreshTokenModel.create({
        refresh_token: refreshToken,
        user_id: user.id,
        user_agent,
    });

    return {
        accessToken,
        refreshToken,
    };
}

export async function refreshToken(refresh_token: string) {
    try {
        const token = await JWT.verifyRefeshToken(refresh_token);
        if (!token) throw new ApiError(httpStatus.FORBIDDEN, "INVALID_TOKEN");
        const { id, permissions } = token;
        const access_token = await JWT.createAccessToken({ id, permissions });
        return access_token;
    } catch (error) {
        console.log(error);
        return error;
    }
}

export async function loginByTwitter(
    email: string,
    user_name: string,
    name: string,
    twitter_id: string,
    avatar: string,
    user_agent: string,
    country_code: string
) {
    try {
        let user = await UserModel.findOne({ where: { twitter_id, deleted_at: null } });
        if (!user) {
            const hashPassword = await generatePasswordHash("password");
            let data: any = {
                email: null,
                user_name,
                name,
                twitter_id,
                avatar,
                country_code,
                password: hashPassword,
            };
            user = await UserModel.create(data);
        }

        return createTokens(user, user_agent);
    } catch (error) {
        console.log(error);
        return error;
    }
}

export async function generatePasswordHash(password: string): Promise<string> {
    const passwordSalt = await bcryptjs.genSalt(PASSWORD_SALT);
    return await bcryptjs.hash(password, passwordSalt);
}
