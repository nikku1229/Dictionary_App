import React from "react";
import { View, Text } from "react-native";

import { constStyles } from "../../styles/global/const";
import { searchScreenStyle } from "../../styles/screens/searchScreenStyle";

function SettingScreen() {
  return (
    <View style={[constStyles.flexDefault, searchScreenStyle.container]}>
      <Text>SettingScreen</Text>
    </View>
  );
}

export default SettingScreen;
