import { View, Text, TouchableOpacity, StyleSheet, Image } from "react-native";
import { useRouter } from "expo-router";

export default function Home() {
  const router = useRouter();

  return (
    <View style={styles.container}>


      {/* كارت الشحن */}
      <TouchableOpacity style={styles.card} onPress={() => router.push("/charge")}>
        <Image source={require("./charge2.jpeg")} style={styles.image} />
        <Text style={styles.label}>charge</Text>
      </TouchableOpacity>

      {/* كارت الدعم/المحادثة */}
      <TouchableOpacity style={styles.card} onPress={() => router.push("/marketplace")}>
        <Image source={require("./meeting.jpeg")} style={styles.image} />
        <Text style={styles.label}>marketplace</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#020617",
    alignItems: "center",
    justifyContent: "center",
    padding: 18,
    gap: 26,
  },

  starBtn: {
    position: "absolute",
    top: 24,
    right: 18,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: "#e5e7eb",
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 3,
    borderColor: "#0f172a",
  },
  starText: { fontSize: 28, color: "#0f172a", fontWeight: "bold" },

  card: { width: "100%", alignItems: "center" },
  image: {
    width: 220,
    height: 220,
    borderRadius: 12,
    marginBottom: 10,
  },
  label: {
    color: "#e5e7eb",
    fontSize: 40,
    fontWeight: "300",
    letterSpacing: 1,
  },
});
