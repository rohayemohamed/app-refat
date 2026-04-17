import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert } from "react-native";
import { useRouter } from "expo-router";
import { apiFetch } from "./../../src/lib/api";
import { useAuth } from "./../../src/context/AuthContext";

export default function TransferCoins() {
  const router = useRouter();
  const { loginWithToken } = useAuth(); // هنستخدمها لتحديث user بعد التحويل (بطريقة بسيطة)
  const [toUserId, setToUserId] = useState("");
  const [amount, setAmount] = useState("");
  const [loading, setLoading] = useState(false);

  const submit = async () => {
    const toId = Number(toUserId);
    const amt = Number(amount);

    if (!Number.isInteger(toId) || toId <= 0) return Alert.alert("خطأ", "اكتب ID صحيح");
    if (!Number.isFinite(amt) || amt <= 0) return Alert.alert("خطأ", "اكتب عدد كوينز صحيح");

    try {
      setLoading(true);

      const res = await apiFetch("/api/wallet/transfer", {
        method: "POST",
        body: JSON.stringify({ toUserId: toId, amount: amt }),
      });

      Alert.alert("تم ✅", `تم تحويل ${amt} كوينز للمستخدم #${toId}`);

      // ✅ تحديث بيانات المستخدم (wallet) بسرعة:
      // أبسط حل: نعمل fetch /me من خلال AuthContext (لو عندك refreshUser أحسن)
      // هنا هنجيب token من AsyncStorage داخل apiFetch (انت عامل كده غالباً) فمش محتاج token.
      // بس لو حابب: اعمل route يرجع wallet الجديد.
      // هنكتفي بالرجوع.
      router.back();
    } catch (e: any) {
      Alert.alert("فشل", e?.message || "حصل خطأ");
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.screen}>
      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={() => router.back()} activeOpacity={0.9}>
          <Text style={styles.backText}>←</Text>
        </TouchableOpacity>
        <Text style={styles.title}>تحويل كوينز</Text>
        <View style={{ width: 46 }} />
      </View>

      <View style={styles.card}>
        <Text style={styles.label}>ID المستلم</Text>
        <TextInput
          value={toUserId}
          onChangeText={setToUserId}
          keyboardType="number-pad"
          placeholder="مثال: 4"
          placeholderTextColor="#64748b"
          style={styles.input}
        />

        <Text style={styles.label}>عدد الكوينز</Text>
        <TextInput
          value={amount}
          onChangeText={setAmount}
          keyboardType="number-pad"
          placeholder="مثال: 50"
          placeholderTextColor="#64748b"
          style={styles.input}
        />

        <TouchableOpacity style={[styles.btn, loading && { opacity: 0.6 }]} onPress={submit} disabled={loading}>
          <Text style={styles.btnText}>{loading ? "جارِ التحويل..." : "تحويل"}</Text>
        </TouchableOpacity>

        <Text style={styles.note}>
          ⚠️ التحويل نهائي. اتأكد من الـ ID قبل ما تضغط.
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: "#000", paddingTop: 30 },
  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 16,
    marginBottom: 14,
  },
  backBtn: {
    width: 46, height: 46, borderRadius: 8,
    borderWidth: 2, borderColor: "#0b5f7a",
    alignItems: "center", justifyContent: "center",
  },
  backText: { color: "#0b5f7a", fontSize: 24, fontWeight: "900" },
  title: { color: "#fff", fontSize: 22, fontWeight: "900" },

  card: {
    marginHorizontal: 16,
    borderRadius: 14,
    borderWidth: 2,
    borderColor: "#083f52",
    backgroundColor: "#06131a",
    padding: 16,
    gap: 10,
  },
  label: { color: "#e5e7eb", fontWeight: "800" },
  input: {
    backgroundColor: "#0b0b0b",
    borderWidth: 1,
    borderColor: "#1f3a46",
    borderRadius: 10,
    padding: 12,
    color: "#fff",
  },
  btn: {
    marginTop: 8,
    backgroundColor: "#0b5f7a",
    borderWidth: 2,
    borderColor: "#083f52",
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: "center",
  },
  btnText: { color: "#fff", fontSize: 18, fontWeight: "900" },
  note: { color: "#94a3b8", marginTop: 8, textAlign: "center" },
});
