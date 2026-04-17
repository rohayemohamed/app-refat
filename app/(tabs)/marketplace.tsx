import React, { useEffect, useState } from "react";
import { View, Text, TouchableOpacity, StyleSheet, FlatList, Alert } from "react-native";
import { apiFetch } from "./../../src/lib/api";
import { useAuth } from "./../../src/context/AuthContext";
import { useRouter } from "expo-router";

type Listing = {
    id: number;
    title: string;
    game: string;
    description: string;
    price_coins: number;
    status: "active" | "sold";
    seller_name?: string;
};

export default function Marketplace() {
    const router = useRouter();
    const { user, refreshMe } = useAuth();
    const [items, setItems] = useState<Listing[]>([]);
    const [loading, setLoading] = useState(false);

    const load = async () => {
      setLoading(true);
      try {
        const res = await apiFetch("/api/marketplace/listings");

        const list = Array.isArray(res) ? res : (res.items || []);
        setItems(list);

        await refreshMe?.();
      } catch (e: any) {
        Alert.alert("Error", e.message || "Failed");
      } finally {
        setLoading(false);
      }
    };

    useEffect(() => {
        load();
    }, []);

    const buy = async (listingId: number, price: number) => {
        if ((user?.wallet || 0) < price) {
            Alert.alert("رصيد غير كافي", "اشحن Coins من صفحة الشحن أولاً");
            return;
        }

        Alert.alert("تأكيد الشراء", `هيتم خصم ${price} Coins من رصيدك`, [
            { text: "إلغاء", style: "cancel" },
            {
                text: "شراء",
                onPress: async () => {
                    try {
                        await apiFetch("/api/orders/buy", {
                            method: "POST",
                            body: JSON.stringify({ listingId }),
                        });
                        Alert.alert("✅ تم", "تم شراء الإعلان بنجاح");
                        await load();
                    } catch (e: any) {
                        Alert.alert("فشل", e.message || "Failed");
                    }
                },
            },
        ]);
    };

    return (
        <View style={styles.container}>
            <View style={styles.top}>
                <TouchableOpacity onPress={() => router.back()}><Text style={styles.back}>←</Text></TouchableOpacity>

                <View style={styles.walletBox}>
                    <Text style={styles.walletText}>🪙 {user?.wallet ?? 0} Coins</Text>
                </View>

                <TouchableOpacity style={styles.chargeBtn} onPress={() => router.push("/charge")}>
                    <Text style={styles.chargeText}>شحن</Text>
                </TouchableOpacity>
            </View>

            <Text style={styles.title}>🛒 Marketplace</Text>

            <FlatList
                data={items}
                keyExtractor={(x) => String(x.id)}
                refreshing={loading}
                onRefresh={load}
                contentContainerStyle={{ paddingBottom: 30 }}
                renderItem={({ item }) => (
                    <View style={[styles.card, item.status !== "active" && { opacity: 0.5 }]}>
                        <Text style={styles.cardTitle}>{item.title}</Text>
                        <Text style={styles.meta}>🎮 {item.game}  •  👤 {item.seller_name || "Seller"}</Text>
                        <Text style={styles.desc}>{item.description}</Text>

                        <View style={styles.row}>
                            <Text style={styles.price}>🪙 {item.price_coins}</Text>

                            <TouchableOpacity
                                disabled={item.status !== "active"}
                                onPress={() => buy(item.id, item.price_coins)}
                                style={[styles.buyBtn, item.status !== "active" && { backgroundColor: "#334155" }]}
                            >
                                <Text style={styles.buyText}>{item.status === "active" ? "شراء" : "مباع"}</Text>
                            </TouchableOpacity>
                        </View>
                    </View>
                )}
                ListEmptyComponent={<Text style={styles.empty}>لا يوجد إعلانات</Text>}
            />
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: "#000", padding: 14 },
    top: { flexDirection: "row", alignItems: "center", justifyContent: "space-between" },
    back: { color: "#64b5f6", fontSize: 34, fontWeight: "bold" },

    walletBox: { paddingHorizontal: 12, paddingVertical: 8, borderRadius: 12, backgroundColor: "#0f172a", borderWidth: 1, borderColor: "#1e293b" },
    walletText: { color: "#e5e7eb", fontSize: 16, fontWeight: "bold" },

    chargeBtn: { backgroundColor: "#0f5d6e", paddingVertical: 10, paddingHorizontal: 16, borderRadius: 10 },
    chargeText: { color: "#fff", fontWeight: "bold" },

    title: { color: "#fff", textAlign: "center", fontSize: 24, marginVertical: 12 },

    card: { backgroundColor: "#0b1220", borderRadius: 14, padding: 14, borderWidth: 1, borderColor: "#1e293b", marginBottom: 12 },
    cardTitle: { color: "#fff", fontSize: 18, fontWeight: "800" },
    meta: { color: "#94a3b8", marginTop: 6 },
    desc: { color: "#e5e7eb", marginTop: 10, lineHeight: 20 },

    row: { flexDirection: "row", justifyContent: "space-between", alignItems: "center", marginTop: 14 },
    price: { color: "#10b981", fontSize: 18, fontWeight: "bold" },

    buyBtn: { backgroundColor: "#7a2a7d", paddingVertical: 10, paddingHorizontal: 18, borderRadius: 10 },
    buyText: { color: "#fff", fontWeight: "bold", fontSize: 16 },

    empty: { color: "#64748b", textAlign: "center", marginTop: 20 },
});
