import React, { useEffect, useMemo, useState } from "react";
import { View, Text, TouchableOpacity, StyleSheet, FlatList, Alert } from "react-native";
import { useRouter } from "expo-router";
import { apiFetch } from "./../../src/lib/api";

// ✅ لو هتستخدم IAP:
import * as RNIap from "react-native-iap";

type Pack = { id: string; coins: number; usd: number; productId: string };

// لازم تعمل Products في Google Play Console بنفس الـ productId
const PACKS: Pack[] = [
  { id: "p1", coins: 10, usd: 1, productId: "coins_10" },
  { id: "p2", coins: 20, usd: 2, productId: "coins_20" },
  { id: "p3", coins: 30, usd: 3, productId: "coins_30" },
  { id: "p4", coins: 40, usd: 4, productId: "coins_40" },
  { id: "p5", coins: 50, usd: 5, productId: "coins_50" },
  { id: "p6", coins: 60, usd: 6, productId: "coins_60" },
  { id: "p7", coins: 70, usd: 7, productId: "coins_70" },
  { id: "p8", coins: 80, usd: 8, productId: "coins_80" },
];

export default function TopUp() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const productIds = useMemo(() => PACKS.map(p => p.productId), []);

  useEffect(() => {
    let purchaseSub: any;

    (async () => {
      try {
        await RNIap.initConnection();
        await RNIap.getProducts({ skus: productIds });

        // Listener: لما الشراء ينجح
        purchaseSub = RNIap.purchaseUpdatedListener(async (purchase) => {
          try {
            // Android: purchaseToken موجود
            const purchaseToken = (purchase as any).purchaseToken;
            const productId = purchase.productId;

            if (!purchaseToken) return;

            // ✅ ابعت للسيرفر يتحقق ويزوّد wallet
            await apiFetch("/api/billing/google/verify", {
              method: "POST",
              body: JSON.stringify({ purchaseToken, productId }),
            });

            // ✅ أنهِ المعاملة
            await RNIap.finishTransaction({ purchase, isConsumable: true });

            Alert.alert("تم الشحن", "تم إضافة الكوينز إلى محفظتك ✅");
          } catch (e: any) {
            console.log(e);
            Alert.alert("خطأ", e?.message || "فشل تأكيد الدفع");
          }
        });

        // Listener: أخطاء
        RNIap.purchaseErrorListener((err) => {
          console.log("IAP Error", err);
        });
      } catch (e) {
        console.log(e);
      }
    })();

    return () => {
      purchaseSub?.remove?.();
      RNIap.endConnection();
    };
  }, [productIds]);

  const buy = async (pack: Pack) => {
    try {
      setLoading(true);
      await RNIap.requestPurchase({ sku: pack.productId, andDangerouslyFinishTransactionAutomaticallyIOS: false });
    } catch (e: any) {
      Alert.alert("فشل الشراء", e?.message || "حاول تاني");
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.screen}>
      {/* Header */}
      <View style={styles.headerRow}>
        <TouchableOpacity style={styles.backBtn} onPress={() => router.back()} activeOpacity={0.9}>
          <Text style={styles.backText}>←</Text>
        </TouchableOpacity>

        <Text style={styles.headerTitle}>بوابه جوجل بلاي</Text>

        <TouchableOpacity
          style={styles.historyBtn}
          onPress={() => router.push("/transactions" as any)} // اعملها بعدين
          activeOpacity={0.9}
        >
          <Text style={styles.historyText}>سجل{"\n"}المعاملات</Text>
        </TouchableOpacity>
      </View>

      {/* Grid 2 columns */}
      <FlatList
        data={PACKS}
        keyExtractor={(i) => i.id}
        numColumns={2}
        contentContainerStyle={styles.grid}
        columnWrapperStyle={{ justifyContent: "space-between" }}
        renderItem={({ item }) => (
          <View style={styles.cell}>
            <TouchableOpacity
              style={styles.coinCard}
              onPress={() => buy(item)}
              activeOpacity={0.9}
              disabled={loading}
            >
              <Text style={styles.coinText}>🪙 {item.coins}</Text>
            </TouchableOpacity>
            <Text style={styles.priceText}>${item.usd}</Text>
          </View>
        )}
      />

      {/* Bottom big */}
      <View style={styles.bottomBox}>
        <Text style={styles.bottomText}>عدد الكوين اللي بيتم{"\n"}شحنه</Text>
        <Text style={{ fontSize: 22, marginTop: 8 }}>🪙</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: "#000", paddingTop: 30 },
  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    marginBottom: 10,
  },
  backBtn: {
    width: 46,
    height: 46,
    borderRadius: 8,
    borderWidth: 2,
    borderColor: "#0b5f7a",
    alignItems: "center",
    justifyContent: "center",
  },
  backText: { color: "#0b5f7a", fontSize: 24, fontWeight: "900" },

  headerTitle: { color: "#fff", fontSize: 22, fontWeight: "800" },

  historyBtn: {
    backgroundColor: "#0b5f7a",
    borderWidth: 2,
    borderColor: "#083f52",
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: 6,
    alignItems: "center",
  },
  historyText: { color: "#fff", fontWeight: "900", textAlign: "center" },

  grid: { paddingHorizontal: 26, paddingTop: 10, paddingBottom: 10, gap: 18 },
  cell: { width: "48%", alignItems: "center", marginBottom: 16 },

  coinCard: {
    width: "100%",
    height: 64,
    borderRadius: 12,
    backgroundColor: "#6d1d7a", // بنفسجي قريب للصورة
    borderWidth: 2,
    borderColor: "#1f3a46",
    alignItems: "center",
    justifyContent: "center",
  },
  coinText: { color: "#fff", fontSize: 28, fontWeight: "900" },
  priceText: { color: "#fff", fontSize: 28, fontWeight: "800", marginTop: 8 },

  bottomBox: {
    alignSelf: "center",
    width: "78%",
    marginTop: 6,
    backgroundColor: "#0b2e69",
    borderRadius: 18,
    borderWidth: 2,
    borderColor: "#083f52",
    paddingVertical: 18,
    alignItems: "center",
  },
  bottomText: { color: "#fff", fontSize: 22, fontWeight: "900", textAlign: "center", lineHeight: 30 },
});
