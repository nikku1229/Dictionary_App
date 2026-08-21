import React from "react";
import { View, Text } from "react-native";

import { constStyles } from "../../styles/global/const";
import { settingScreenStyle } from "../../styles/screens/settingScreenStyle";

function SettingScreen() {
  return (
    <View style={[constStyles.flexDefault, settingScreenStyle.container]}>
      <Text style={[settingScreenStyle.text]}>Still working on it....</Text>
    </View>
  );
}

export default SettingScreen;
