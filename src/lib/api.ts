import AsyncStorage from "@react-native-async-storage/async-storage";

export const API_BASE = "https://api.tr-tito.com";

export async function apiFetch(path: string, options: RequestInit = {}) {
    const token = await AsyncStorage.getItem("token");

    const headers: any = {
        "Content-Type": "application/json",
        ...(options.headers || {}),
    };

    if (token && !headers.Authorization) {
        headers.Authorization = `Bearer ${token}`;
    }

    const res = await fetch(`${API_BASE}${path}`, {
        ...options,
        headers,
    });

    const text = await res.text();
    let data: any = {};

    try {
        data = text ? JSON.parse(text) : {};
    } catch {
        data = { message: text };
    }

    if (!res.ok) {
        throw new Error(data.message || "Request failed");
    }

    return data;
}