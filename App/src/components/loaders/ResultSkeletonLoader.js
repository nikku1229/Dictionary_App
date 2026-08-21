import React from "react";
import { View } from "react-native";

import { ResultSkeletonStyle } from "../../../styles/components/loaders/ResultSkeletonStyle";

function ResultSkeletonLoader() {
  return (
    <View style={[ResultSkeletonStyle.container]}>
      <View
        style={[
          ResultSkeletonStyle.topBackBtn,
          ResultSkeletonStyle.borderRadius,
        ]}
      ></View>
      <View
        style={[
          ResultSkeletonStyle.secondBox,
          ResultSkeletonStyle.borderRadius,
        ]}
      ></View>
      <View
        style={[
          ResultSkeletonStyle.secondBox,
          ResultSkeletonStyle.borderRadius,
        ]}
      ></View>
      <View
        style={[
          ResultSkeletonStyle.secondBox,
          ResultSkeletonStyle.borderRadius,
        ]}
      ></View>
      <View
        style={[
          ResultSkeletonStyle.secondBox,
          ResultSkeletonStyle.borderRadius,
        ]}
      ></View>
      <View style={[ResultSkeletonStyle.btns]}>
        <View
          style={[
            ResultSkeletonStyle.btns.btn,
            ResultSkeletonStyle.borderRadius,
          ]}
        ></View>
        <View
          style={[
            ResultSkeletonStyle.btns.btn,
            ResultSkeletonStyle.borderRadius,
          ]}
        ></View>
      </View>
    </View>
  );
}

export default ResultSkeletonLoader;
