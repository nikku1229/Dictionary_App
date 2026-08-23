import { useEffect } from "react";
import { NavigationContainer } from "@react-navigation/native";
import { SafeAreaProvider } from "react-native-safe-area-context";

import BottomTabNavigator from "./src/navigation/BottomTabNavigator";
import Header from "./src/components/Header";
import Toast from "./src/components/Toast";
import useSearchStore from "./src/store/useSearchStore";

export default function App() {
  const { loadRecentHistory, loadFavourite } = useSearchStore();

  useEffect(() => {
    loadRecentHistory();
    loadFavourite();
  }, []);

  return (
    <SafeAreaProvider>
      <NavigationContainer>
        <Toast />
        <Header />
        <BottomTabNavigator />
      </NavigationContainer>
    </SafeAreaProvider>
  );
}
