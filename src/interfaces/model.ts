import { WhereOptions, Order, Includeable } from 'sequelize';

export enum ETimeString {
    OneHour = '1H',
    OneDay = '1D',
    SevenDay = '7D',
    OneMonth = '1M',
    ThreeMonth = '3M',
    OneYear = '1Y',
    All = 'ALL',
}

export interface QueryParams {
    page: number;
    limit: number;
    where?: WhereOptions;
    order?: Order;
    attributes?: string[];
    raw?: boolean;
    include?: Includeable | Includeable[];
}

export interface PaginationData {
    items: any[];
    total: number;
}


export type Signals = {
    name: string;
    count: number;
};


export enum EWalletType {
    MetaMask = "metamask",
    Near = "Near",
    CoinbaseWallet = "coinbase",
    WalletConnect = "walletconnect",
    ZerionWallet = "zerion",
}