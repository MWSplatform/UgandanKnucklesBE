export interface UserCredential {
    email: string;
    password: string;
    name?: string;
}

export interface LoginByTokenPayload {
    accessToken: string;
}

export interface ResponseRequestToken {
    oauthRequestToken: string;
    oauthRequestTokenSecret: string;
}
export interface LoginByOAuthPayload {
    oauthToken: string;
    oauthVerifier: string;
    is_dawae?: boolean;
}

export interface RefreshTokenPayload {
    refreshToken: string;
}

export interface TokenPayload {
    id: number;
    permissions: string[];
}

export enum EUserPermission {
    Admin = 3,
    Mod = 2,
    Member = 1,
}