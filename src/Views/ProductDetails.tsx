import React, { useLayoutEffect, useState } from "react";
import {
  View,
  Text,
  Image,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from "react-native";
import { RouteProp, useNavigation, useRoute } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { AntDesign } from "@expo/vector-icons";
import { MainStackParamList } from "../types/navigation";
import products from "../data/products";
import { useCart } from "../context/CartContext";

type Nav = NativeStackNavigationProp<MainStackParamList, "ProductDetails">;
type Route = RouteProp<MainStackParamList, "ProductDetails">;

export default function ProductDetails() {
  const navigation = useNavigation<Nav>();
  const { params } = useRoute<Route>();
  const { addToCart } = useCart();

  const product = products.find((p) => p.id === params.productId);
  const [isFav, setIsFav] = useState(false);

  useLayoutEffect(() => {
    navigation.setOptions({
      title: product?.name ?? "Producto",
      headerRight: () => (
        <View style={{ flexDirection: "row", gap: 16 }}>
          <TouchableOpacity onPress={() => setIsFav((f) => !f)}>
            <AntDesign
              name={"heart"}
              size={22}
              color={isFav ? "#ef4444" : "#d1d5db"}
            />
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() =>
              Alert.alert("Compartir", `Mira este producto: ${product?.name}`)
            }
          >
            <AntDesign name="share-alt" size={22} color="#374151" />
          </TouchableOpacity>
        </View>
      ),
    });
  }, [navigation, product, isFav]);

  if (!product) {
    return (
      <View style={styles.center}>
        <Text style={styles.notFound}>Producto no encontrado</Text>
      </View>
    );
  }

  const handleAddToCart = () => {
    addToCart(product);
    Alert.alert(
      "Agregado ✓",
      `${product.name} se agregó al carrito.`,
      [
        { text: "Seguir comprando" },
        {
          text: "Ir al carrito",
          onPress: () => navigation.navigate("MainTabs", { screen: "Cart" }),
        },
      ]
    );
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <Image source={{ uri: product.image }} style={styles.image} />

      <View style={styles.body}>
        <Text style={styles.category}>{product.category}</Text>
        <Text style={styles.name}>{product.name}</Text>
        <Text style={styles.price}>${product.price.toFixed(2)}</Text>

        <Text style={styles.descTitle}>Descripción</Text>
        <Text style={styles.desc}>{product.description}</Text>

        <TouchableOpacity
          style={styles.addBtn}
          activeOpacity={0.85}
          onPress={handleAddToCart}
        >
          <AntDesign name="shopping-cart" size={20} color="#fff" />
          <Text style={styles.addBtnText}>Añadir al carrito</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#fff" },
  center: { flex: 1, justifyContent: "center", alignItems: "center" },
  notFound: { fontSize: 16, color: "#6b7280" },
  image: { width: "100%", height: 300, resizeMode: "cover" },
  body: { padding: 20 },
  category: {
    fontSize: 12,
    fontWeight: "600",
    color: "#9ca3af",
    textTransform: "uppercase",
    marginBottom: 4,
  },
  name: { fontSize: 24, fontWeight: "800", color: "#111827" },
  price: {
    fontSize: 22,
    fontWeight: "800",
    color: "#059669",
    marginTop: 6,
  },
  descTitle: {
    fontSize: 16,
    fontWeight: "700",
    color: "#374151",
    marginTop: 20,
    marginBottom: 6,
  },
  desc: { fontSize: 14, color: "#4b5563", lineHeight: 22 },
  addBtn: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#059669",
    paddingVertical: 14,
    borderRadius: 12,
    marginTop: 28,
    gap: 8,
  },
  addBtnText: { color: "#fff", fontSize: 16, fontWeight: "700" },
});
