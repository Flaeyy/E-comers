import React from "react";
import {
  View,
  Text,
  FlatList,
  Image,
  TouchableOpacity,
  StyleSheet,
  StatusBar,
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { MainStackParamList } from "../types/navigation";
import products from "../data/products";

type Nav = NativeStackNavigationProp<MainStackParamList>;

export default function Home() {
  const navigation = useNavigation<Nav>();

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" />

      <Text style={styles.header}>🛍️ Tienda</Text>
      <Text style={styles.subtitle}>Explora nuestros productos</Text>

      <FlatList
        data={products}
        keyExtractor={(item) => item.id.toString()}
        numColumns={2}
        columnWrapperStyle={styles.row}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.card}
            activeOpacity={0.85}
            onPress={() =>
              navigation.navigate("ProductDetails", { productId: item.id })
            }
          >
            <Image source={{ uri: item.image }} style={styles.image} />
            <Text style={styles.category}>{item.category}</Text>
            <Text style={styles.name} numberOfLines={1}>
              {item.name}
            </Text>
            <Text style={styles.price}>${item.price.toFixed(2)}</Text>
          </TouchableOpacity>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f9fafb" },
  header: {
    fontSize: 28,
    fontWeight: "800",
    color: "#111827",
    paddingHorizontal: 16,
    paddingTop: 16,
  },
  subtitle: {
    fontSize: 14,
    color: "#6b7280",
    paddingHorizontal: 16,
    marginBottom: 12,
  },
  list: { paddingHorizontal: 8, paddingBottom: 24 },
  row: { justifyContent: "space-between" },
  card: {
    backgroundColor: "#fff",
    borderRadius: 14,
    margin: 8,
    flex: 1,
    maxWidth: "47%",
    shadowColor: "#000",
    shadowOpacity: 0.06,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 2 },
    elevation: 3,
    overflow: "hidden",
  },
  image: { width: "100%", height: 140, resizeMode: "cover" },
  category: {
    fontSize: 11,
    color: "#9ca3af",
    fontWeight: "600",
    marginTop: 10,
    marginHorizontal: 10,
    textTransform: "uppercase",
  },
  name: {
    fontSize: 14,
    fontWeight: "700",
    color: "#1f2937",
    marginHorizontal: 10,
    marginTop: 2,
  },
  price: {
    fontSize: 15,
    fontWeight: "800",
    color: "#059669",
    marginHorizontal: 10,
    marginTop: 4,
    marginBottom: 12,
  },
});