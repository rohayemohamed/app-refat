import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from "react-native";
import { useRouter } from "expo-router";
import { useAuth } from "../../src/context/AuthContext";

export default function Profile() {
  const router = useRouter();
  const { user, logout } = useAuth();

  const name = user?.name ?? "الاسم";
  const id = user?.id ?? "-";
  const wallet = user?.wallet ?? 0;

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        {/* Top area */}
        <View style={styles.topRow}>
          <View style={{ width: 70 }} />
          <View style={styles.avatarWrap}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>صوره</Text>
            </View>
          </View>

          <TouchableOpacity
            style={styles.editNameBtn}
            onPress={() => router.push("/edit-name" as any)} // غير المسار لو عندك شاشة تعديل اسم
            activeOpacity={0.85}
          >
            <View style={styles.editIcon} />
            <Text style={styles.editText}>تعديل الاسم</Text>
          </TouchableOpacity>
        </View>

        {/* Name + ID big button */}
        <TouchableOpacity
          style={styles.bigNameBtn}
          onPress={() => router.push("/profile-details" as any)} // اختياري
          activeOpacity={0.9}
        >
          <Text style={styles.bigNameText}>{name}  •  {id}</Text>
        </TouchableOpacity>

        {/* 2 buttons row */}
        <View style={styles.row2}>
         <TouchableOpacity
           style={styles.smallBtn}
           activeOpacity={0.9}
           onPress={() => router.push("/topup")} // 👈 شاشة بوابة الدفع
         >
           <Text style={styles.smallBtnText}>عدد الكوين وبوابه{"\n"}جوجل</Text>
         </TouchableOpacity>
<TouchableOpacity
  style={styles.smallBtn}
  activeOpacity={0.9}
  onPress={() => router.push("/transfer-coins")}
>
  <Text style={styles.smallBtnText}>تحويل{"\n"}كوينز</Text>
</TouchableOpacity>


          <TouchableOpacity style={styles.smallBtn} activeOpacity={0.9}>
            <Text style={styles.smallBtnText}>الدعم</Text>
          </TouchableOpacity>
        </View>

        {/* Settings box */}
        <View style={styles.settingsBox}>
          <Text style={styles.settingsText}>
            الاعدادات {"\n"}
       
          </Text>
        </View>

        {/* Wallet display (اختياري) */}
        <View style={styles.walletBox}>
          <Text style={styles.walletText}>💰 Wallet: {wallet} جنيه</Text>
        </View>

        {/* Logout */}
        <TouchableOpacity style={styles.logoutBtn} onPress={logout} activeOpacity={0.9}>
          <Text style={styles.logoutText}>تسجيل الخروج</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

const ACCENT = "#0b5f7a"; // قريب من اللي في الصورة
const ACCENT_DARK = "#083f52";

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#000",
  },
  content: {
    padding: 18,
    paddingTop: 40,
    alignItems: "center",
    gap: 16,
  },

  topRow: {
    width: "100%",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
  },

  avatarWrap: {
    flex: 1,
    alignItems: "center",
  },
  avatar: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: ACCENT,
    borderWidth: 3,
    borderColor: ACCENT_DARK,
    alignItems: "center",
    justifyContent: "center",
  },
  avatarText: {
    color: "#fff",
    fontSize: 22,
    fontWeight: "700",
  },

  editNameBtn: {
    width: 95,
    alignItems: "center",
    gap: 8,
  },
  editIcon: {
    width: 44,
    height: 64,
    backgroundColor: "#777",
    borderRadius: 8,
  },
  editText: {
    color: "#fff",
    fontSize: 14,
  },

  bigNameBtn: {
    width: "88%",
    backgroundColor: ACCENT,
    borderRadius: 8,
    paddingVertical: 14,
    paddingHorizontal: 14,
    borderWidth: 2,
    borderColor: ACCENT_DARK,
    alignItems: "center",
  },
  bigNameText: {
    color: "#fff",
    fontSize: 22,
    fontWeight: "700",
  },

  row2: {
    width: "88%",
    flexDirection: "row",
    gap: 14,
    justifyContent: "space-between",
  },
  smallBtn: {
    flex: 1,
    backgroundColor: ACCENT,
    borderRadius: 14,
    paddingVertical: 18,
    paddingHorizontal: 12,
    borderWidth: 2,
    borderColor: ACCENT_DARK,
    alignItems: "center",
    justifyContent: "center",
    minHeight: 78,
  },
  smallBtnText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "700",
    textAlign: "center",
    lineHeight: 22,
  },

  settingsBox: {
    width: "88%",
    backgroundColor: ACCENT,
    borderRadius: 12,
    paddingVertical: 16,
    paddingHorizontal: 14,
    borderWidth: 2,
    borderColor: ACCENT_DARK,
    alignItems: "center",
  },
  settingsText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "700",
    textAlign: "center",
    lineHeight: 26,
  },

  walletBox: {
    width: "88%",
    borderRadius: 12,
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderWidth: 1,
    borderColor: "#222",
    backgroundColor: "#0b0b0b",
    alignItems: "center",
  },
  walletText: {
    color: "#22c55e",
    fontSize: 18,
    fontWeight: "800",
  },

  logoutBtn: {
    width: "72%",
    marginTop: 10,
    backgroundColor: ACCENT,
    borderRadius: 12,
    paddingVertical: 16,
    borderWidth: 2,
    borderColor: ACCENT_DARK,
    alignItems: "center",
  },
  logoutText: {
    color: "#fff",
    fontSize: 22,
    fontWeight: "800",
  },
});
