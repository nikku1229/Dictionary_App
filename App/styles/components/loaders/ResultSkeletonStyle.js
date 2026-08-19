import { StyleSheet } from "react-native";

export const ResultSkeletonStyle = StyleSheet.create({
  container: {
    flex: 1,
    gap: 10,
  },

  borderRadius: {
    borderRadius: 6,
  },

  topBackBtn: {
    width: "20%",
    backgroundColor: "#efefef",
    height: 20,
  },

  secondBox: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#efefef",
    gap: 20,
    height: 100,
  },

  btns: {
    flexDirection: "row",
    gap: 20,

    btn: {
      flex: 1,
      backgroundColor: "#efefef",
      height: 40,
    },
  },
});
