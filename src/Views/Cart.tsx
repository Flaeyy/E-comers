import React from "react";
import {
  View,
  Text,
  FlatList,
  Image,
  TouchableOpacity,
  StyleSheet,
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { AntDesign } from "@expo/vector-icons";
import { MainStackParamList } from "../types/navigation";
import { useCart } from "../context/CartContext";

type Nav = NativeStackNavigationProp<MainStackParamList>;

export default function Cart() {
  const navigation = useNavigation<Nav>();
  const { items, removeFromCart, totalPrice, totalItems } = useCart();

  if (items.length === 0) {
    return (
      <View style={styles.empty}>
        <AntDesign name="shopping-cart" size={64} color="#d1d5db" />
        <Text style={styles.emptyTitle}>Tu carrito está vacío</Text>
        <Text style={styles.emptyHint}>
          Agrega productos desde la tienda para verlos aquí.
        </Text>
        <TouchableOpacity
          style={styles.shopBtn}
          onPress={() => navigation.navigate("MainTabs", { screen: "Home" })}
        >
          <Text style={styles.shopBtnText}>Ir a la tienda</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.header}>
        🛒 Carrito ({totalItems} {totalItems === 1 ? "artículo" : "artículos"})
      </Text>

      <FlatList
        data={items}
        keyExtractor={(item) => item.id.toString()}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 16 }}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Image source={{ uri: item.image }} style={styles.thumb} />
            <View style={styles.info}>
              <Text style={styles.name} numberOfLines={1}>
                {item.name}
              </Text>
              <Text style={styles.qty}>Cantidad: {item.quantity}</Text>
              <Text style={styles.price}>
                ${(item.price * item.quantity).toFixed(2)}
              </Text>
            </View>
            <TouchableOpacity
              onPress={() => removeFromCart(item.id)}
              style={styles.removeBtn}
            >
              <AntDesign name="delete" size={18} color="#ef4444" />
            </TouchableOpacity>
          </View>
        )}
      />

      <View style={styles.summary}>
        <View style={styles.row}>
          <Text style={styles.totalLabel}>Total</Text>
          <Text style={styles.totalValue}>${totalPrice.toFixed(2)}</Text>
        </View>
        <TouchableOpacity
          style={styles.checkoutBtn}
          activeOpacity={0.85}
          onPress={() => navigation.navigate("Checkout")}
        >
          <Text style={styles.checkoutText}>Finalizar compra</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f9fafb" },
  header: {
    fontSize: 22,
    fontWeight: "800",
    color: "#111827",
    padding: 16,
  },
  card: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    marginHorizontal: 16,
    marginBottom: 10,
    borderRadius: 12,
    padding: 10,
    shadowColor: "#000",
    shadowOpacity: 0.04,
    shadowRadius: 6,
    elevation: 2,
  },
  thumb: { width: 70, height: 70, borderRadius: 10, resizeMode: "cover" },
  info: { flex: 1, marginLeft: 12 },
  name: { fontSize: 14, fontWeight: "700", color: "#1f2937" },
  qty: { fontSize: 12, color: "#6b7280", marginTop: 2 },
  price: { fontSize: 15, fontWeight: "800", color: "#059669", marginTop: 4 },
  removeBtn: { padding: 8 },
  summary: {
    backgroundColor: "#fff",
    borderTopWidth: 1,
    borderTopColor: "#e5e7eb",
    padding: 16,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 14,
  },
  totalLabel: { fontSize: 18, fontWeight: "700", color: "#374151" },
  totalValue: { fontSize: 20, fontWeight: "800", color: "#059669" },
  checkoutBtn: {
    backgroundColor: "#111827",
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: "center",
  },
  checkoutText: { color: "#fff", fontSize: 16, fontWeight: "700" },
  empty: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 32,
    backgroundColor: "#f9fafb",
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: "700",
    color: "#374151",
    marginTop: 16,
  },
  emptyHint: {
    fontSize: 14,
    color: "#6b7280",
    textAlign: "center",
    marginTop: 6,
  },
  shopBtn: {
    marginTop: 20,
    backgroundColor: "#059669",
    paddingHorizontal: 28,
    paddingVertical: 12,
    borderRadius: 10,
  },
  shopBtnText: { color: "#fff", fontWeight: "700", fontSize: 14 },
});
