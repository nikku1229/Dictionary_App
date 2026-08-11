import React from "react";
import { View, Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { headerStyle } from "../../styles/components/HeaderStyle";

export default function Header() {
  return (
    <SafeAreaView style={[headerStyle.headerTopbar]}>
      <View>
        <Text style={[headerStyle.headerTitle]}>Dictionary</Text>
      </View>
    </SafeAreaView>
  );
}
