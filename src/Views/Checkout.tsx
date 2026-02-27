import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { useNavigation, CommonActions } from "@react-navigation/native";
import { AntDesign } from "@expo/vector-icons";
import { useCart } from "../context/CartContext";

export default function Checkout() {
  const navigation = useNavigation();
  const { items, totalPrice, clearCart } = useCart();

  const handleConfirm = () => {
    clearCart();
    navigation.dispatch(
      CommonActions.reset({
        index: 0,
        routes: [
          {
            name: "MainTabs",
            state: { routes: [{ name: "Home" }] },
          },
        ],
      })
    );
  };

  return (
    <View style={styles.container}>
      <AntDesign
        name="check-circle"
        size={64}
        color="#059669"
        style={{ marginBottom: 20 }}
      />

      <Text style={styles.title}>Resumen de compra</Text>

      <View style={styles.card}>
        {items.map((item) => (
          <View key={item.id} style={styles.row}>
            <Text style={styles.itemName} numberOfLines={1}>
              {item.quantity}× {item.name}
            </Text>
            <Text style={styles.itemPrice}>
              ${(item.price * item.quantity).toFixed(2)}
            </Text>
          </View>
        ))}

        <View style={[styles.row, styles.totalRow]}>
          <Text style={styles.totalLabel}>Total</Text>
          <Text style={styles.totalValue}>${totalPrice.toFixed(2)}</Text>
        </View>
      </View>

      <TouchableOpacity
        style={styles.confirmBtn}
        activeOpacity={0.85}
        onPress={handleConfirm}
      >
        <Text style={styles.confirmText}>Confirmar pedido</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.backBtn}
        onPress={() => navigation.goBack()}
      >
        <Text style={styles.backText}>Volver al carrito</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f9fafb",
    paddingHorizontal: 24,
    paddingTop: 40,
    alignItems: "center",
  },
  title: {
    fontSize: 24,
    fontWeight: "800",
    color: "#111827",
    marginBottom: 20,
  },
  card: {
    width: "100%",
    backgroundColor: "#fff",
    borderRadius: 14,
    padding: 16,
    shadowColor: "#000",
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 8,
  },
  itemName: { flex: 1, fontSize: 14, color: "#374151" },
  itemPrice: { fontSize: 14, fontWeight: "600", color: "#374151" },
  totalRow: {
    borderTopWidth: 1,
    borderTopColor: "#e5e7eb",
    marginTop: 8,
    paddingTop: 14,
  },
  totalLabel: { fontSize: 18, fontWeight: "700", color: "#111827" },
  totalValue: { fontSize: 20, fontWeight: "800", color: "#059669" },
  confirmBtn: {
    backgroundColor: "#059669",
    paddingVertical: 14,
    paddingHorizontal: 40,
    borderRadius: 12,
    marginTop: 28,
    width: "100%",
    alignItems: "center",
  },
  confirmText: { color: "#fff", fontSize: 16, fontWeight: "700" },
  backBtn: { marginTop: 14 },
  backText: { color: "#6b7280", fontSize: 14, fontWeight: "600" },
});
