import React from "react";
import { View, Text, Image, TouchableOpacity, StyleSheet } from "react-native";
import {
  DrawerContentScrollView,
  DrawerItemList,
  DrawerContentComponentProps,
  DrawerItem,
} from "@react-navigation/drawer";
import { AntDesign } from "@expo/vector-icons";

export default function CustomDrawerContent(props: DrawerContentComponentProps) {
  return (
    <DrawerContentScrollView {...props} contentContainerStyle={styles.scroll}>
      <View style={styles.header}>
        <View style={styles.avatarWrap}>
          <Image
            source={{ uri: "https://as1.ftcdn.net/v2/jpg/18/82/69/52/1000_F_1882695208_WkICQkbwghH9xrunJX8FD6QDTNvxfbQI.jpg" }}
            style={styles.avatar}
          />
        </View>
        <Text style={styles.name}>Felix Dolores</Text>
        <Text style={styles.email}>felix.dolores@uabc.edu.mx</Text>
      </View>

     
      <View style={styles.items}>
        <DrawerItemList {...props} />

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>TIENDA</Text>

          <DrawerItem
            label="Carrito"
            labelStyle={styles.itemLabel}
            icon={({ size, color }) => (
              <AntDesign name="shopping-cart" size={size} color={color} />
            )}
            onPress={() => {
              props.navigation.navigate("MainStack", {
                screen: "MainTabs",
                params: { screen: "Cart" },
              } as never);
              props.navigation.closeDrawer();
            }}
            inactiveTintColor="#6B7280"
            activeTintColor="#059669"
          />

          <DrawerItem
            label="Mi Perfil"
            labelStyle={styles.itemLabel}
            icon={({ size, color }) => (
              <AntDesign name="user" size={size} color={color} />
            )}
            onPress={() => {
              props.navigation.navigate("MainStack", {
                screen: "MainTabs",
                params: { screen: "Profile" },
              } as never);
              props.navigation.closeDrawer();
            }}
            inactiveTintColor="#6B7280"
            activeTintColor="#059669"
          />
        </View>
      </View>

      
      <View style={styles.footer}>
        <Text style={styles.footerHint}>© 2026 MiTienda</Text>
      </View>
    </DrawerContentScrollView>
  );
}

const styles = StyleSheet.create({
  scroll: { flexGrow: 1, backgroundColor: "#FFFFFF" },
  header: {
    paddingHorizontal: 24,
    paddingTop: 15,
    paddingBottom: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#E5E7EB",
    backgroundColor: "#FFFFFF",
  },
  avatarWrap: {
    width: 64,
    height: 64,
    borderRadius: 32,
    borderWidth: 2,
    borderColor: "#059669",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 12,
    overflow: "hidden",
  },
  avatar: { width: 64, height: 64 },
  name: {
    fontSize: 18,
    fontWeight: "900",
    color: "#111827",
    lineHeight: 22,
  },
  email: {
    marginTop: 4,
    fontSize: 13,
    fontWeight: "600",
    color: "#6B7280",
  },
  items: { flex: 1, paddingTop: 8, paddingHorizontal: 8 },
  section: {
    marginTop: 8,
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: "#E5E7EB",
  },
  sectionTitle: {
    paddingHorizontal: 16,
    paddingBottom: 6,
    fontSize: 12,
    fontWeight: "800",
    color: "#9CA3AF",
    letterSpacing: 1,
  },
  itemLabel: { fontWeight: "800" },
  footer: {
    padding: 16,
    borderTopWidth: 1,
    borderTopColor: "#E5E7EB",
  },
  footerHint: {
    marginTop: 10,
    textAlign: "center",
    fontSize: 12,
    color: "#9CA3AF",
    fontWeight: "600",
  },
});