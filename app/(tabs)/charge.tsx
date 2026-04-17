import React, { useMemo, useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  FlatList,
  ScrollView,
  Alert,
  Linking,
} from "react-native";
import { useRouter } from "expo-router";

type GameKey = "FREEFIRE" | "PUBG" | "ROBLOX";

type OvalItem = {
  id: string;
  topText: string;
  midIcon?: "diamond";
  bottomText: string;
  tag?: string;
  kind: "package";
  coins?: number;
  price?: number;
  sku?: string;
};

type GameSection = {
  key: GameKey;
  title: string;
  primaryColor: string;
  contactLabel: string;
  packagesTop: OvalItem[];
  packagesBottom: OvalItem[];
};

const WHATSAPP_NUMBER = "201140138778";
const WHATSAPP_DEFAULT_MSG = "السلام عليكم، عايز أشحن كوينز.";

const openWhatsApp = async (message: string) => {
  try {
    const text = encodeURIComponent(message);

    const appUrl = `whatsapp://send?phone=${WHATSAPP_NUMBER}&text=${text}`;
    const webUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${text}`;

    const supported = await Linking.canOpenURL(appUrl);

    if (supported) {
      await Linking.openURL(appUrl);
    } else {
      await Linking.openURL(webUrl);
    }
  } catch (error) {
    Alert.alert("خطأ", "تعذر فتح واتساب. تأكد إن التطبيق متثبت على الجهاز.");
  }
};

const GAMES: GameSection[] = [
  {
    key: "FREEFIRE",
    title: "فري فاير",
    primaryColor: "#0b5f7a",
    contactLabel: "تواصل معنا",
    packagesTop: [
      {
        id: "ff-500",
        topText: "500",
        midIcon: "diamond",
        bottomText: "200 جنيه",
        kind: "package",
        coins: 500,
        price: 200,
        sku: "coins_500",
      },
      {
        id: "ff-400",
        topText: "400",
        midIcon: "diamond",
        bottomText: "165 جنيه",
        kind: "package",
        coins: 400,
        price: 165,
        sku: "coins_400",
      },
      {
        id: "ff-300",
        topText: "300",
        midIcon: "diamond",
        bottomText: "120 جنيه",
        kind: "package",
        coins: 300,
        price: 120,
        sku: "coins_300",
      },
      {
        id: "ff-200",
        topText: "200",
        midIcon: "diamond",
        bottomText: "85 جنيه",
        kind: "package",
        coins: 200,
        price: 85,
        sku: "coins_200",
      },
      {
        id: "ff-100",
        topText: "100",
        midIcon: "diamond",
        bottomText: "45 جنيه",
        kind: "package",
        coins: 100,
        price: 45,
        sku: "coins_100",
      },
    ],
    packagesBottom: [
      {
        id: "ff-5000",
        topText: "5000",
        midIcon: "diamond",
        bottomText: "1900 جنيه",
        kind: "package",
        coins: 5000,
        price: 1900,
        sku: "coins_5000",
      },
      {
        id: "ff-4000",
        topText: "4000",
        midIcon: "diamond",
        bottomText: "1500 جنيه",
        kind: "package",
        coins: 4000,
        price: 1500,
        sku: "coins_4000",
      },
      {
        id: "ff-3000",
        topText: "3000",
        midIcon: "diamond",
        bottomText: "1200 جنيه",
        kind: "package",
        coins: 3000,
        price: 1200,
        sku: "coins_3000",
      },
      {
        id: "ff-2010",
        topText: "2010",
        midIcon: "diamond",
        bottomText: "780 جنيه",
        kind: "package",
        coins: 2010,
        price: 780,
        sku: "coins_2010",
      },
      {
        id: "ff-1060",
        topText: "1060",
        midIcon: "diamond",
        bottomText: "400 جنيه",
        kind: "package",
        coins: 1060,
        price: 400,
        sku: "coins_1060",
      },
    ],
  },
  {
    key: "PUBG",
    title: "ببجي",
    primaryColor: "#0b5f7a",
    contactLabel: "تواصل معنا",
    packagesTop: [
      {
        id: "p-1800",
        topText: "1800",
        tag: "شده",
        bottomText: "1000 جنيه",
        kind: "package",
        coins: 1800,
        price: 1000,
        sku: "coins_1800",
      },
      {
        id: "p-660",
        topText: "660",
        tag: "شده",
        bottomText: "400 جنيه",
        kind: "package",
        coins: 660,
        price: 400,
        sku: "coins_660",
      },
      {
        id: "p-325",
        topText: "325",
        tag: "شده",
        bottomText: "200 جنيه",
        kind: "package",
        coins: 325,
        price: 200,
        sku: "coins_325",
      },
      {
        id: "p-120",
        topText: "120",
        tag: "شده",
        bottomText: "85 جنيه",
        kind: "package",
        coins: 120,
        price: 85,
        sku: "coins_120",
      },
      {
        id: "p-60",
        topText: "60",
        tag: "شده",
        bottomText: "45 جنيه",
        kind: "package",
        coins: 60,
        price: 45,
        sku: "coins_60",
      },
    ],
    packagesBottom: [
      {
        id: "p-64800",
        topText: "64800",
        tag: "شده",
        bottomText: "31400 جنيه",
        kind: "package",
        coins: 64800,
        price: 31400,
        sku: "coins_64800",
      },
      {
        id: "p-32400",
        topText: "32400",
        tag: "شده",
        bottomText: "15600 جنيه",
        kind: "package",
        coins: 32400,
        price: 15600,
        sku: "coins_32400",
      },
      {
        id: "p-16200",
        topText: "16200",
        tag: "شده",
        bottomText: "7800 جنيه",
        kind: "package",
        coins: 16200,
        price: 7800,
        sku: "coins_16200",
      },
      {
        id: "p-8100",
        topText: "8100",
        tag: "شده",
        bottomText: "3900 جنيه",
        kind: "package",
        coins: 8100,
        price: 3900,
        sku: "coins_8100",
      },
      {
        id: "p-3850",
        topText: "3850",
        tag: "شده",
        bottomText: "1950 جنيه",
        kind: "package",
        coins: 3850,
        price: 1950,
        sku: "coins_3850",
      },
    ],
  },
  {
    key: "ROBLOX",
    title: "روبلكس",
    primaryColor: "#0b5f7a",
    contactLabel: "تواصل معنا",
    packagesTop: [
      {
        id: "r-800",
        topText: "800",
        tag: "روب",
        bottomText: "450 جنيه",
        kind: "package",
        coins: 800,
        price: 450,
        sku: "coins_800",
      },
      {
        id: "r-400",
        topText: "400",
        tag: "روب",
        bottomText: "230 جنيه",
        kind: "package",
        coins: 400,
        price: 230,
        sku: "coins_400",
      },
      {
        id: "r-240",
        topText: "240",
        tag: "روب",
        bottomText: "190 جنيه",
        kind: "package",
        coins: 240,
        price: 190,
        sku: "coins_240",
      },
      {
        id: "r-120",
        topText: "120",
        tag: "روب",
        bottomText: "100 جنيه",
        kind: "package",
        coins: 120,
        price: 100,
        sku: "coins_120",
      },
      {
        id: "r-80",
        topText: "80",
        tag: "روب",
        bottomText: "50 جنيه",
        kind: "package",
        coins: 80,
        price: 50,
        sku: "coins_80",
      },
    ],
    packagesBottom: [
      {
        id: "r-3600",
        topText: "3600",
        tag: "روب",
        bottomText: "2680 جنيه",
        kind: "package",
        coins: 3600,
        price: 2680,
        sku: "coins_3600",
      },
      {
        id: "r-2400",
        topText: "2400",
        tag: "روب",
        bottomText: "1780 جنيه",
        kind: "package",
        coins: 2400,
        price: 1780,
        sku: "coins_2400",
      },
      {
        id: "r-1200",
        topText: "1200",
        tag: "روب",
        bottomText: "900 جنيه",
        kind: "package",
        coins: 1200,
        price: 900,
        sku: "coins_1200",
      },
    ],
  },
];

export default function Charge() {
  const router = useRouter();
  const [selectedGame, setSelectedGame] = useState<GameKey>("FREEFIRE");

  const game = useMemo(
    () => GAMES.find((g) => g.key === selectedGame)!,
    [selectedGame]
  );

  const onPick = (item: OvalItem) => {
    const msg =
      `عايز أشحن:\n` +
      `اللعبة: ${game.title}\n` +
      `الباقة: ${item.topText} ${
        item.midIcon === "diamond" ? "💎" : item.tag ? `(${item.tag})` : ""
      }\n` +
      `السعر: ${item.bottomText}\n` +
      `من فضلك ابعتلي خطوات الدفع.`;

    Alert.alert(
      "الشحن عبر الدعم",
      "الشحن مش مباشر من التطبيق. هيوجهك للدعم على واتساب.",
      [
        { text: "إلغاء", style: "cancel" },
        { text: "تواصل الآن", onPress: () => openWhatsApp(msg) },
      ]
    );
  };

  const onContact = () => openWhatsApp(WHATSAPP_DEFAULT_MSG);

  return (
    <View style={styles.screen}>
      <View style={styles.topTabs}>
        {GAMES.map((g) => (
          <TouchableOpacity
            key={g.key}
            style={[styles.tabBtn, selectedGame === g.key && styles.tabBtnActive]}
            onPress={() => setSelectedGame(g.key)}
            activeOpacity={0.9}
          >
            <Text
              style={[styles.tabText, selectedGame === g.key && styles.tabTextActive]}
            >
              {g.title}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <ScrollView contentContainerStyle={{ paddingBottom: 20 }}>
        <View style={styles.headerRow}>
          <TouchableOpacity style={styles.backBtn} onPress={() => router.back()}>
            <Text style={styles.backText}>←</Text>
          </TouchableOpacity>

          <View
            style={[styles.headerTitleBox, { backgroundColor: game.primaryColor }]}
          >
            <Text style={styles.headerTitle}>{game.title}</Text>
          </View>

          <TouchableOpacity
            style={styles.contactBtn}
            onPress={onContact}
            activeOpacity={0.9}
          >
            <Text style={styles.contactText}>{game.contactLabel}</Text>
          </TouchableOpacity>
        </View>

        <Grid5 items={game.packagesTop} onPress={onPick} />
        <Grid5 items={game.packagesBottom} onPress={onPick} />
      </ScrollView>
    </View>
  );
}

function Grid5({
  items,
  onPress,
}: {
  items: OvalItem[];
  onPress: (item: OvalItem) => void;
}) {
  return (
    <FlatList
      data={items}
      keyExtractor={(i) => i.id}
      numColumns={5}
      scrollEnabled={false}
      contentContainerStyle={styles.grid}
      columnWrapperStyle={styles.gridRow}
      renderItem={({ item }) => (
        <TouchableOpacity
          style={styles.oval}
          onPress={() => onPress(item)}
          activeOpacity={0.9}
        >
          <Text style={styles.ovalTop}>{item.topText}</Text>

          {item.midIcon === "diamond" ? (
            <Text style={styles.midIcon}>💎</Text>
          ) : item.tag ? (
            <Text style={styles.midTag}>{item.tag}</Text>
          ) : (
            <View style={{ height: 18 }} />
          )}

          <Text style={styles.ovalBottom}>{item.bottomText}</Text>
        </TouchableOpacity>
      )}
    />
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: "#000" },

  topTabs: {
    flexDirection: "row",
    gap: 10,
    padding: 12,
    paddingTop: 16,
    justifyContent: "center",
    backgroundColor: "#000",
    borderBottomWidth: 1,
    borderBottomColor: "#10202a",
  },
  tabBtn: {
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: 999,
    borderWidth: 1,
    borderColor: "#1f3a46",
    backgroundColor: "#06131a",
  },
  tabBtnActive: { borderColor: "#7dd3fc", backgroundColor: "#0a2531" },
  tabText: { color: "#cbd5e1", fontWeight: "700" },
  tabTextActive: { color: "#7dd3fc" },

  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 14,
    paddingTop: 12,
    gap: 10,
  },
  backBtn: {
    width: 44,
    height: 44,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: "#0f3b4e",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#06131a",
  },
  backText: { color: "#7dd3fc", fontSize: 22, fontWeight: "900" },

  headerTitleBox: {
    flex: 1,
    height: 44,
    borderRadius: 6,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 2,
    borderColor: "#0f3b4e",
  },
  headerTitle: { color: "#fff", fontSize: 20, fontWeight: "900" },

  contactBtn: {
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: "#4c1d95",
    backgroundColor: "#6d28d9",
  },
  contactText: { color: "#fff", fontWeight: "900" },

  grid: { paddingHorizontal: 12, paddingTop: 14, gap: 12 },
  gridRow: { justifyContent: "space-between", gap: 10, marginBottom: 10 },

  oval: {
    flex: 1,
    minWidth: 60,
    maxWidth: 80,
    height: 78,
    borderRadius: 999,
    backgroundColor: "#0b2e69",
    borderWidth: 2,
    borderColor: "#8aa0c2",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 6,
  },
  ovalTop: { color: "#fff", fontWeight: "900", fontSize: 16, marginBottom: 2 },
  midIcon: { fontSize: 16, marginBottom: 2 },
  midTag: {
    color: "#dbeafe",
    fontWeight: "800",
    fontSize: 12,
    marginBottom: 2,
  },
  ovalBottom: { color: "#fff", fontWeight: "900", fontSize: 12 },
});