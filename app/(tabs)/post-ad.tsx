import { View, Text, TextInput, TouchableOpacity, StyleSheet } from "react-native";
import { useState } from "react";
import { useAuth } from "./../../src/context/AuthContext";
import { apiFetch } from "./../../src/lib/api";
import { useRouter } from "expo-router";

export default function PostAd() {
    const router = useRouter();
    const [game, setGame] = useState("PUBG");
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [priceCoins, setPriceCoins] = useState("0");
    const [err, setErr] = useState("");

    const submit = async () => {
        setErr("");
        try {
            await apiFetch("/api/marketplace/listings", {
                method: "POST",
                body: JSON.stringify({
                    game,
                    title,
                    description,
                    price_coins: Number(priceCoins),
                    images: [],
                }),
            });
            router.replace("/marketplace");
        } catch (e: any) {
            setErr(e.message || "فشل نشر الإعلان");
        }
    };

    return (
        <View style={styles.container}>
            <Text style={styles.title}>نشر إعلان</Text>
            {err ? <Text style={styles.err}>{err}</Text> : null}

            <TextInput style={styles.input} value={game} onChangeText={setGame} placeholder="GAME مثل PUBG" placeholderTextColor="#94a3b8" />
            <TextInput style={styles.input} value={title} onChangeText={setTitle} placeholder="عنوان الإعلان" placeholderTextColor="#94a3b8" />
            <TextInput
                style={[styles.input, { height: 100 }]}
                value={description}
                onChangeText={setDescription}
                placeholder="وصف"
                placeholderTextColor="#94a3b8"
                multiline
            />
            <TextInput style={styles.input} value={priceCoins} onChangeText={setPriceCoins} placeholder="السعر بالكوينز" placeholderTextColor="#94a3b8" keyboardType="numeric" />

            <TouchableOpacity style={styles.btn} onPress={submit}>
                <Text style={styles.btnText}>نشر</Text>
            </TouchableOpacity>
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: "#020617", padding: 16 },
    title: { color: "#e5e7eb", fontSize: 20, fontWeight: "bold", marginBottom: 10 },
    err: { color: "#ef4444", marginBottom: 10 },
    input: { backgroundColor: "#0f172a", color: "#fff", borderRadius: 12, padding: 12, marginBottom: 10, borderWidth: 1, borderColor: "#1e293b" },
    btn: { backgroundColor: "#38bdf8", padding: 14, borderRadius: 12, marginTop: 6 },
    btnText: { color: "#020617", textAlign: "center", fontWeight: "bold" },
});
