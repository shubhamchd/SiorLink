import api from "@/lib/axios";

export interface User {
    id: string;
    name: string;
    email: string;
}

export interface LoginResponse {
    message: string;
    access_token: string;
    user: User;
}

export interface RegisterResponse {
    message: string;
    id: string;
    email: string;
}

export const login = async (
    email: string,
    password: string
): Promise<LoginResponse> => {
    const res = await api.post<LoginResponse>("/auth/login", {
        email,
        password,
    });

    localStorage.setItem(
        "token",
        res.data.access_token
    );

    localStorage.setItem(
        "user",
        JSON.stringify(res.data.user)
    );

    return res.data;
};

export const register = async (
    name: string,
    email: string,
    password: string
): Promise<RegisterResponse> => {
    const res = await api.post<RegisterResponse>(
        "/auth/register",
        {
            name,
            email,
            password,
        }
    );

    return res.data;
};

export const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
};

export const getUser = (): User | null => {
    if (typeof window === "undefined") {
        return null;
    }

    const user = localStorage.getItem("user");

    if (!user) {
        return null;
    }

    try {
        return JSON.parse(user);
    } catch {
        return null;
    }
};

export const getToken = (): string | null => {
    if (typeof window === "undefined") {
        return null;
    }

    return localStorage.getItem("token");
};

export const isAuthenticated = (): boolean => {
    return !!getToken();
};