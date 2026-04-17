import { View, Text, TextInput, TouchableOpacity, StyleSheet } from "react-native";
import { useRouter } from "expo-router";
import { useState } from "react";
import { apiFetch } from "../src/lib/api";
import { useAuth } from "../src/context/AuthContext";

export default function Register() {
    const router = useRouter();
    const { loginWithToken } = useAuth();

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [err, setErr] = useState("");

    const handleRegister = async () => {
        setErr("");

        if (!name || !email || !password) {
            setErr("كل الحقول مطلوبة");
            return;
        }

        try {
            const res = await apiFetch("/api/auth/register", {
                method: "POST",
                body: JSON.stringify({ name, email, password }),
            });

            // لو الباك بيرجع token
            if (res.token) {
                await loginWithToken(res.token);
                router.replace("/(tabs)");
            } else {
                router.replace("/login");
            }
        } catch (e: any) {
            setErr(e.message || "فشل إنشاء الحساب");
        }
    };

    return (
        <View style={styles.container}>
            <Text style={styles.title}>إنشاء حساب</Text>

            {err ? <Text style={styles.error}>{err}</Text> : null}

            <TextInput
                placeholder="الاسم"
                placeholderTextColor="#94a3b8"
                style={styles.input}
                value={name}
                onChangeText={setName}
            />
            <TextInput
                placeholder="الإيميل"
                placeholderTextColor="#94a3b8"
                style={styles.input}
                value={email}
                onChangeText={setEmail}
            />
            <TextInput
                placeholder="كلمة المرور"
                placeholderTextColor="#94a3b8"
                secureTextEntry
                style={styles.input}
                value={password}
                onChangeText={setPassword}
            />

            <TouchableOpacity style={styles.button} onPress={handleRegister}>
                <Text style={styles.buttonText}>تسجيل</Text>
            </TouchableOpacity>

            <TouchableOpacity onPress={() => router.replace("/login")}>
                <Text style={styles.link}>عندك حساب؟ سجل دخول</Text>
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "#020617",
        justifyContent: "center",
        padding: 20,
    },
    title: {
        color: "#10b981",
        fontSize: 24,
        textAlign: "center",
        marginBottom: 20,
    },
    error: {
        color: "red",
        textAlign: "center",
        marginBottom: 10,
    },
    input: {
        backgroundColor: "#0f172a",
        color: "#fff",
        padding: 15,
        borderRadius: 10,
        marginBottom: 12,
    },
    button: {
        backgroundColor: "#10b981",
        padding: 15,
        borderRadius: 10,
        marginTop: 5,
    },
    buttonText: {
        textAlign: "center",
        fontWeight: "bold",
        color: "#020617",
    },
    link: {
        color: "#94a3b8",
        textAlign: "center",
        marginTop: 15,
    },
});
