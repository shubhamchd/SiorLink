import useSWR from "swr";
import api from "@/lib/axios";

// Match the Url interface from UrlTableRow to keep typing correct
export interface Url {
    id: string;
    originalUrl: string;
    shortCode: string;
    customAlias?: string;
    clicks: number;
    createdAt: string;
}

const fetcher = (url: string) => api.get<Url[]>(url).then((res) => res.data);

export function useUrls() {
    const { data, error, isLoading, mutate } = useSWR("/url/my", fetcher, {
        dedupingInterval: 10000, // 10 seconds deduplication
        focusThrottleInterval: 10000,
        revalidateOnFocus: true,
        revalidateOnReconnect: true,
    });

    return {
        urls: data ?? [],
        loading: isLoading,
        error,
        mutate, // Let components easily trigger a revalidation after they mutate data
    };
}
