import * as JWT from "../utils/jwt";

import { FastifyReply } from "fastify";
import { RequestWithUser } from "../interfaces/request";
import ApiError from "../classes/api-error";
import httpStatus from "http-status";
import { EUserPermission } from "../interfaces/authentication";

export async function verifyAccessToken(request: RequestWithUser, reply: FastifyReply): Promise<any> {
    try {
        await verify(request);
    } catch (error) {
        reply.code(httpStatus.UNAUTHORIZED).send('UNAUTHORIZED');
    }
    
}


export async function verifyAdminPermission(request: RequestWithUser, reply: FastifyReply): Promise<any> {
    try {
        await verify(request);
        if (!request?.user?.permissions || request?.user?.permissions[0] !== EUserPermission.Admin) reply.code(httpStatus.UNAUTHORIZED).send('UNAUTHORIZED');
        
    } catch (error) {
        reply.code(httpStatus.UNAUTHORIZED).send('UNAUTHORIZED');
    }
}


async function verify(request: RequestWithUser): Promise<any> {
    const token = JWT.getToken(request);
    if (!token) throw new ApiError(httpStatus.UNAUTHORIZED, 'MISSING_TOKEN');

    const verifiedToken = await JWT.verifyAccessToken(token);
    if (!verifiedToken) throw new ApiError(httpStatus.UNAUTHORIZED, 'INVALID_TOKEN');
    
    request.user = {
        id: verifiedToken.id,
        permissions: verifiedToken.permissions,
    };
}
