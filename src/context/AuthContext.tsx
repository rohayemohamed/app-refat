import React, { createContext, useContext, useEffect, useState } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { apiFetch } from "../lib/api";

type User = {
    id: number;
    name: string;
    email: string;
    wallet: number;
} | null;

type AuthContextType = {
    user: User;
    isLoading: boolean;

    token: string | null;

    loginWithToken: (token: string) => Promise<void>;
    logout: () => Promise<void>;

    // ✅ جديد
    refreshMe: () => Promise<void>;
    updateWalletLocal: (wallet: number) => void;
};

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
    const [user, setUser] = useState<User>(null);
    const [token, setToken] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    // ✅ هات بيانات المستخدم لو في token
    const refreshMe = async () => {
        const t = token ?? (await AsyncStorage.getItem("token"));
        if (!t) {
            setUser(null);
            return;
        }
        const me = await apiFetch("/api/auth/me");
        setUser(me);
    };

    // ✅ تحديث الرصيد محليًا بسرعة (optional)
    const updateWalletLocal = (wallet: number) => {
        setUser((prev) => (prev ? { ...prev, wallet } : prev));
    };

    async function loadSession() {
        try {
            const t = await AsyncStorage.getItem("token");
            if (!t) {
                setIsLoading(false);
                return;
            }

            setToken(t);
            await refreshMe();
        } catch {
            await AsyncStorage.removeItem("token");
            setToken(null);
            setUser(null);
        } finally {
            setIsLoading(false);
        }
    }

    useEffect(() => {
        loadSession();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const loginWithToken = async (t: string) => {
        await AsyncStorage.setItem("token", t);
        setToken(t);
        await refreshMe();
    };

    const logout = async () => {
        await AsyncStorage.removeItem("token");
        setToken(null);
        setUser(null);
    };

    return (
        <AuthContext.Provider
            value={{
                user,
                isLoading,
                token,
                loginWithToken,
                logout,
                refreshMe,
                updateWalletLocal,
            }}
        >
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const ctx = useContext(AuthContext);
    if (!ctx) throw new Error("useAuth must be used within AuthProvider");
    return ctx;
}
