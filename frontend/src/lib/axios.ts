import axios from "axios";

const apiBaseUrl =
    process.env.NEXT_PUBLIC_API_URL?.replace(/\/$/, "") ||
    "http://localhost:5000";

const api = axios.create({
    baseURL: apiBaseUrl,
    headers: {
        "Content-Type": "application/json",
    },
});

import toast from "react-hot-toast";

api.interceptors.request.use((config) => {
    if (typeof window !== "undefined") {
        const token = localStorage.getItem("token");

        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
    }

    return config;
});

api.interceptors.response.use(
    (response) => response,
    (error) => {
        if (typeof window !== "undefined") {
            const status = error.response?.status;
            let friendlyMessage = error.response?.data?.message;

            if (status === 429) {
                friendlyMessage = "You're doing that too fast — please wait a moment and try again.";
                toast.error(friendlyMessage);
            } else if (status === 401) {
                if (!window.location.pathname.includes('/login')) {
                    friendlyMessage = "Your session has expired. Please log in again.";
                    toast.error(friendlyMessage);
                }
            } else if (status >= 500) {
                friendlyMessage = "Something went wrong on our end. Please try again later.";
                toast.error(friendlyMessage);
            }

            // Normalize the error message so downstream components (like forms) 
            // will display this friendly string instead of raw backend exceptions.
            if (error.response?.data) {
                error.response.data.message = friendlyMessage;
            }
        }
        return Promise.reject(error);
    }
);

import axiosRetry from "axios-retry";
axiosRetry(api, {
    retries: 3,
    retryDelay: (retryCount, error) => {
        if (error.response?.status === 429 && error.response?.headers?.["retry-after"]) {
            const retryAfter = parseInt(error.response.headers["retry-after"], 10);
            if (!isNaN(retryAfter)) {
                return retryAfter * 1000;
            }
        }
        return axiosRetry.exponentialDelay(retryCount, error);
    },
    retryCondition: (error) => {
        return axiosRetry.isNetworkOrIdempotentRequestError(error) || error.response?.status === 429;
    },
});

export default api;