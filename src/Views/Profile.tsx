import React from "react";
import {
  View,
  Text,
  Image,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from "react-native";
import { AntDesign } from "@expo/vector-icons";

export default function Profile() {

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      showsVerticalScrollIndicator={false}
    >
      {/* Avatar */}
      <View style={styles.avatarWrap}>
        <Image
          source={{
            uri: "https://as1.ftcdn.net/v2/jpg/18/82/69/52/1000_F_1882695208_WkICQkbwghH9xrunJX8FD6QDTNvxfbQI.jpg",
          }}
          style={styles.avatar}
        />
        <Text style={styles.name}>Felix Dolores</Text>
        <Text style={styles.email}>felix.dolores@uabc.edu.mx</Text>
      </View>

      {/* Info cards */}
      <View style={styles.card}>
        <InfoRow icon="environment" label="Dirección" value="Calle colinas 123, ensenada" />
        <InfoRow icon="phone" label="Teléfono" value="+52 555 123 4567" />
        <InfoRow icon="credit-card" label="Método de pago" value="•••• 4242" />
      </View>

    </ScrollView>
  );
}

function InfoRow({
  icon,
  label,
  value,
}: {
  icon: keyof typeof AntDesign.glyphMap;
  label: string;
  value: string;
}) {
  return (
    <View style={styles.infoRow}>
      <AntDesign name={icon} size={20} color="#059669" style={{ marginRight: 12 }} />
      <View style={{ flex: 1 }}>
        <Text style={styles.infoLabel}>{label}</Text>
        <Text style={styles.infoValue}>{value}</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f9fafb" },
  content: { paddingBottom: 40 },
  avatarWrap: { alignItems: "center", paddingTop: 32, paddingBottom: 20 },
  avatar: { width: 100, height: 100, borderRadius: 50, marginBottom: 12 },
  name: { fontSize: 22, fontWeight: "800", color: "#111827" },
  email: { fontSize: 14, color: "#6b7280", marginTop: 2 },
  card: {
    backgroundColor: "#fff",
    marginHorizontal: 20,
    borderRadius: 14,
    padding: 16,
    shadowColor: "#000",
    shadowOpacity: 0.04,
    shadowRadius: 8,
    elevation: 2,
  },
  infoRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#f3f4f6",
  },
  infoLabel: { fontSize: 12, color: "#9ca3af", fontWeight: "600" },
  infoValue: { fontSize: 15, color: "#1f2937", fontWeight: "600", marginTop: 2 },
});