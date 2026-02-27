import { NavigatorScreenParams } from "@react-navigation/native";

export type Product = {
  id: number;
  name: string;
  price: number;
  image: string;
  description: string;
  category: string;
};

export type CartItem = Product & { quantity: number };

export type MainTabsParamList = {
  Home: undefined;
  Cart: undefined;
  Profile: undefined;
};

export type MainStackParamList = {
  MainTabs: NavigatorScreenParams<MainTabsParamList>;
  ProductDetails: { productId: number };
  Checkout: undefined;
};

export type DrawerParamList = {
  MainStack: NavigatorScreenParams<MainStackParamList>;
};
