import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { SafeAreaProvider } from "react-native-safe-area-context";

import BottomTabNavigator from "./src/navigation/BottomTabNavigator";
import Header from "./src/components/Header";


export default function App() {
  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <Header />
        <BottomTabNavigator />
      </NavigationContainer>
    </SafeAreaProvider>
  );
}
