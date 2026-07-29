export interface Url {
    id: string;
    originalUrl: string;
    shortCode: string;
    customAlias?: string;
    shortUrl: string;
    qrCode?: string;
    clicks: number;
    createdAt: string;
    lastVisited?: string;
}