import React, { useEffect, useState } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ImageBackground, KeyboardAvoidingView, Platform } from "react-native";
import { useRouter } from "expo-router";
import { apiFetch } from "./../src/lib/api";
import { useAuth } from "./../src/context/AuthContext";
import * as Google from "expo-auth-session/providers/google";
import * as Facebook from "expo-auth-session/providers/facebook";
import * as WebBrowser from "expo-web-browser";
import { LinearGradient } from "expo-linear-gradient";
import { FontAwesome } from "@expo/vector-icons";

WebBrowser.maybeCompleteAuthSession();

export default function Login() {
  const router = useRouter();
  const { loginWithToken } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState("");
  const [loading, setLoading] = useState(false);
  const [oauthLoading, setOauthLoading] = useState<"google" | "facebook" | null>(null);

  // ✅ Google Auth Request
  const [googleReq, googleRes, googlePrompt] = Google.useAuthRequest({
    expoClientId: "GOOGLE_EXPO_CLIENT_ID",
    androidClientId: "GOOGLE_ANDROID_CLIENT_ID",
    iosClientId: "GOOGLE_IOS_CLIENT_ID",
    webClientId: "GOOGLE_WEB_CLIENT_ID",
    responseType: "id_token",
    scopes: ["openid", "profile", "email"],
  });

  // ✅ Facebook Auth Request
  const [fbReq, fbRes, fbPrompt] = Facebook.useAuthRequest({
    clientId: "FACEBOOK_APP_ID",
    responseType: "token",
    scopes: ["public_profile", "email"],
  });

  // 🔐 Login عادي
  const handleLogin = async () => {
    setErr("");
    setLoading(true);
    try {
      const res = await apiFetch("/api/auth/login", {
        method: "POST",
        body: JSON.stringify({ email, password }),
      });

      await loginWithToken(res.token);
      router.replace("/(tabs)");
    } catch (e: any) {
      setErr(e.message || "فشل تسجيل الدخول");
    } finally {
      setLoading(false);
    }
  };

  // ✅ Google response → call backend
  useEffect(() => {
    (async () => {
      if (googleRes?.type !== "success") return;

      const idToken =
        googleRes.authentication?.idToken ||
        (googleRes.params as any)?.id_token;

      if (!idToken) {
        setErr("Google: لم يتم استلام id_token");
        return;
      }

      setErr("");
      setOauthLoading("google");
      try {
        // ✅ endpoint الصحيح: الباك يعمل verify ويرجع JWT
        const res = await apiFetch("/api/auth/oauth/google", {
          method: "POST",
          body: JSON.stringify({ idToken }),
        });

        await loginWithToken(res.token);
        router.replace("/(tabs)");
      } catch (e: any) {
        setErr(e.message || "Google login failed");
      } finally {
        setOauthLoading(null);
      }
    })();
  }, [googleRes]);

  // ✅ Facebook response → call backend
  useEffect(() => {
    (async () => {
      if (fbRes?.type !== "success") return;

      const accessToken =
        fbRes.authentication?.accessToken ||
        (fbRes.params as any)?.access_token;

      if (!accessToken) {
        setErr("Facebook: لم يتم استلام access_token");
        return;
      }

      setErr("");
      setOauthLoading("facebook");
      try {
        // ✅ endpoint الصحيح: الباك يعمل verify ويرجع JWT
        const res = await apiFetch("/api/auth/oauth/facebook", {
          method: "POST",
          body: JSON.stringify({ accessToken }),
        });

        await loginWithToken(res.token);
        router.replace("/(tabs)");
      } catch (e: any) {
        setErr(e.message || "Facebook login failed");
      } finally {
        setOauthLoading(null);
      }
    })();
  }, [fbRes]);

  return (
    <ImageBackground
      source={require("./tito.jpeg")} // 👈 حط صورة هنا (أو شيل ImageBackground وخليه Gradient بس)
      resizeMode="cover"
      style={styles.bg}
    >
      {/* Overlay + Gradient */}
      <LinearGradient
        colors={["rgba(2,6,23,0.92)", "rgba(2,6,23,0.70)", "rgba(2,6,23,0.92)"]}
        style={styles.overlay}
      >
        <KeyboardAvoidingView
          style={{ flex: 1, justifyContent: "center" }}
          behavior={Platform.OS === "ios" ? "padding" : undefined}
        >
          <View style={styles.card}>
            <Text style={styles.title}>تسجيل الدخول</Text>

            {err ? <Text style={styles.error}>{err}</Text> : null}

            <TextInput
              placeholder="الإيميل"
              placeholderTextColor="#94a3b8"
              style={styles.input}
              value={email}
              onChangeText={setEmail}
              autoCapitalize="none"
            />

            <TextInput
              placeholder="كلمة المرور"
              placeholderTextColor="#94a3b8"
              secureTextEntry
              style={styles.input}
              value={password}
              onChangeText={setPassword}
            />

            <TouchableOpacity style={[styles.button, loading && { opacity: 0.6 }]} onPress={handleLogin} disabled={loading}>
              <Text style={styles.buttonText}>{loading ? "جاري الدخول..." : "دخول"}</Text>
            </TouchableOpacity>

            <View style={styles.divider}>
              <View style={styles.line} />
              <Text style={styles.or}>أو</Text>
              <View style={styles.line} />
            </View>

            {/* Google */}
            <TouchableOpacity
              style={[styles.oauthBtn, styles.google, (!googleReq || oauthLoading) && { opacity: 0.7 }]}
              disabled={!googleReq || !!oauthLoading}
              onPress={() => googlePrompt()}
              activeOpacity={0.9}
            >
              <FontAwesome name="google" size={18} color="#111827" />
              <Text style={styles.oauthText}>
                {oauthLoading === "google" ? "جاري تسجيل Google..." : "تسجيل باستخدام Google"}
              </Text>
            </TouchableOpacity>

            {/* Facebook */}
            <TouchableOpacity
              style={[styles.oauthBtn, styles.facebook, (!fbReq || oauthLoading) && { opacity: 0.7 }]}
              disabled={!fbReq || !!oauthLoading}
              onPress={() => fbPrompt()}
              activeOpacity={0.9}
            >
              <FontAwesome name="facebook" size={18} color="#fff" />
              <Text style={[styles.oauthText, { color: "#fff" }]}>
                {oauthLoading === "facebook" ? "جاري تسجيل Facebook..." : "تسجيل باستخدام Facebook"}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity onPress={() => router.push("/register")}>
              <Text style={styles.link}>مستخدم جديد؟ إنشاء حساب</Text>
            </TouchableOpacity>
          </View>
        </KeyboardAvoidingView>
      </LinearGradient>
    </ImageBackground>
  );
}

const styles = StyleSheet.create({
  bg: { flex: 1, backgroundColor: "#020617" },
  overlay: { flex: 1, padding: 20 },

  card: {
    backgroundColor: "rgba(15,23,42,0.72)",
    borderWidth: 1,
    borderColor: "rgba(148,163,184,0.18)",
    padding: 18,
    borderRadius: 16,
    backdropFilter: "blur(8px)" as any, // web only (مش هتأثر على اندرويد)
  },

  title: { color: "#38bdf8", fontSize: 26, textAlign: "center", marginBottom: 14, fontWeight: "800" },
  error: { color: "#ef4444", textAlign: "center", marginBottom: 10 },

  input: {
    backgroundColor: "rgba(2,6,23,0.75)",
    borderWidth: 1,
    borderColor: "rgba(148,163,184,0.18)",
    color: "#fff",
    padding: 14,
    borderRadius: 12,
    marginBottom: 10,
  },

  button: { backgroundColor: "#38bdf8", padding: 14, borderRadius: 12, marginTop: 6 },
  buttonText: { textAlign: "center", fontWeight: "900", color: "#020617", fontSize: 16 },

  divider: { flexDirection: "row", alignItems: "center", marginVertical: 14 },
  line: { flex: 1, height: 1, backgroundColor: "rgba(148,163,184,0.20)" },
  or: { color: "#94a3b8", marginHorizontal: 10, fontWeight: "700" },

  oauthBtn: {
    padding: 13,
    borderRadius: 12,
    alignItems: "center",
    marginBottom: 10,
    flexDirection: "row",
    justifyContent: "center",
    gap: 10,
  },
  google: { backgroundColor: "#ffffff" },
  facebook: { backgroundColor: "#1877F2" },
  oauthText: { fontWeight: "900", color: "#111827" },

  link: { color: "#cbd5e1", textAlign: "center", marginTop: 10 },
});
