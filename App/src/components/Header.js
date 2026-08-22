import React from "react";
import { View, Text, StatusBar } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { headerStyle } from "../../styles/components/HeaderStyle";

export default function Header() {
  return (
    <SafeAreaView style={[headerStyle.headerTopbar]}>
      <StatusBar barStyle="dark-content" backgroundColor="white" />
      <View>
        <Text style={[headerStyle.headerTitle]}>Dictionary</Text>
      </View>
    </SafeAreaView>
  );
}
