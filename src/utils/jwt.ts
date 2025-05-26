import jwt from 'jsonwebtoken';
import { FastifyRequest } from 'fastify';
import { JWT_SECRET, JWT_REFRESH_TOKEN_SECRET, JWT_EXPIRED_IN, JWT_REFRESH_EXPIRED_IN, JWT_RESET_PASSWORD_SECRET, JWT_RESET_PASSWORD_EXPIRED_IN } from '../config';
import { TokenPayload } from '../interfaces/authentication';

const createToken = async (payload: any, secret: string, expiresIn: number): Promise<string> => jwt.sign(payload, secret, { expiresIn });

export const createAccessToken = async (payload: TokenPayload): Promise<string> => createToken(payload, JWT_SECRET, JWT_EXPIRED_IN);

export const createRefreshToken = async (payload: TokenPayload): Promise<string> => createToken(payload, JWT_REFRESH_TOKEN_SECRET, JWT_REFRESH_EXPIRED_IN);

export const createResetPasswordToken = async (payload: any): Promise<string> => createToken(payload, JWT_RESET_PASSWORD_SECRET, JWT_RESET_PASSWORD_EXPIRED_IN);

export const verifyAccessToken = async (token: string): Promise<any> => jwt.verify(token, JWT_SECRET);

export const verifyRefeshToken = async (token: string): Promise<any> => jwt.verify(token, JWT_REFRESH_TOKEN_SECRET);

export const verifyResetPasswordToken = async (token: string): Promise<any> => jwt.verify(token, JWT_RESET_PASSWORD_SECRET);

export const getToken = (req: FastifyRequest): string => {
    if (!req.headers) return;

    const authorization = req.headers.authorization;
    if (!authorization) return;

    const tokens = authorization.split('Bearer ');
    return tokens && tokens[1];
};

export const createAuthorization = async (payload: any): Promise<string> => {
    return `Bearer ${await createToken(payload, JWT_SECRET, JWT_EXPIRED_IN)}`;
};
