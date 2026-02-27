import "react-native-gesture-handler";
import React from "react";
import {
  DefaultTheme,
  NavigationContainer,
  LinkingOptions,
} from "@react-navigation/native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { createDrawerNavigator } from "@react-navigation/drawer";
import { AntDesign } from "@expo/vector-icons";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import * as ExpoLinking from "expo-linking";
import { View, Text } from "react-native";

import Home from "./src/Views/Home";
import ProductDetails from "./src/Views/ProductDetails";
import Cart from "./src/Views/Cart";
import Checkout from "./src/Views/Checkout";
import Profile from "./src/Views/Profile";
import CustomDrawerContent from "./src/Components/CustomDrawerContainer";
import { CartProvider, useCart } from "./src/context/CartContext";

import type {
  DrawerParamList,
  MainStackParamList,
  MainTabsParamList,
} from "./src/types/navigation";

const Drawer = createDrawerNavigator<DrawerParamList>();
const Stack = createNativeStackNavigator<MainStackParamList>();
const Tab = createBottomTabNavigator<MainTabsParamList>();

const linking: LinkingOptions<DrawerParamList> = {
  prefixes: [ExpoLinking.createURL("/"), "myapp://", "https://mitienda.com"],
  config: {
    screens: {
      MainStack: {
        screens: {
          MainTabs: {
            screens: {
              Home: "home",
              Cart: "cart",
              Profile: "profile",
            },
          },
          ProductDetails: "product/:productId",
          Checkout: "checkout",
        },
      },
    },
  },
};

function CartBadge() {
  const { totalItems } = useCart();
  if (totalItems === 0) return null;
  return (
    <View
      style={{
        position: "absolute",
        top: -4,
        right: -8,
        backgroundColor: "#ef4444",
        borderRadius: 10,
        minWidth: 18,
        height: 18,
        justifyContent: "center",
        alignItems: "center",
        paddingHorizontal: 4,
      }}
    >
      <Text style={{ color: "#fff", fontSize: 10, fontWeight: "800" }}>
        {totalItems > 99 ? "99+" : totalItems}
      </Text>
    </View>
  );
}

function MainTabsNavigator() {
  return (
    <Tab.Navigator
      id="MainTabs"
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: "#059669",
        tabBarInactiveTintColor: "#9ca3af",
        tabBarStyle: {
          borderTopWidth: 1,
          borderTopColor: "#e5e7eb",
          backgroundColor: "#fff",
          height: 60,
          paddingBottom: 8,
        },
      }}
    >
      <Tab.Screen
        name="Home"
        component={Home}
        options={{
          title: "Tienda",
          tabBarIcon: ({ color, size }) => (
            <AntDesign name="home" size={size} color={color} />
          ),
        }}
      />
      <Tab.Screen
        name="Cart"
        component={Cart}
        options={{
          title: "Carrito",
          tabBarIcon: ({ color, size }) => (
            <View>
              <AntDesign name="shopping-cart" size={size} color={color} />
              <CartBadge />
            </View>
          ),
        }}
      />
      <Tab.Screen
        name="Profile"
        component={Profile}
        options={{
          title: "Perfil",
          tabBarIcon: ({ color, size }) => (
            <AntDesign name="user" size={size} color={color} />
          ),
        }}
      />
    </Tab.Navigator>
  );
}

function MainStackNavigator() {
  return (
    <Stack.Navigator id="MainStack">
      <Stack.Screen
        name="MainTabs"
        component={MainTabsNavigator}
        options={{ headerShown: false }}
      />
      <Stack.Screen
        name="ProductDetails"
        component={ProductDetails}
        options={{ title: "Producto" }}
      />
      <Stack.Screen
        name="Checkout"
        component={Checkout}
        options={{ title: "Checkout" }}
      />
    </Stack.Navigator>
  );
}

function DrawerNavigator() {
  return (
    <Drawer.Navigator
      id="MainDraw"
      drawerContent={(props) => <CustomDrawerContent {...props} />}
      screenOptions={{
        headerShown: true,
        drawerActiveTintColor: "#059669",
        headerTintColor: "#111827",
      }}
    >
      <Drawer.Screen
        name="MainStack"
        component={MainStackNavigator}
        options={{ title: "MiTienda" }}
      />
    </Drawer.Navigator>
  );
}

export default function App() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <CartProvider>
        <NavigationContainer
          linking={linking}
          theme={{
            ...DefaultTheme,
            colors: { ...DefaultTheme.colors, background: "#FFFFFF" },
          }}
        >
          <DrawerNavigator />
        </NavigationContainer>
      </CartProvider>
    </GestureHandlerRootView>
  );
}