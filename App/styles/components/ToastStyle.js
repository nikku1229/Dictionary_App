import { StyleSheet } from "react-native";

export const ToastStyle = StyleSheet.create({
  toastContainer: {
    position: "absolute",
    bottom: 50,
    left: "50%",
    transform: [{ translateX: "-50%" }, { translateY: "-50%" }],
    backgroundColor: "#f0f0f0",
    zIndex: 1,
    padding: 10,
    borderRadius: 10,
    flexDirection: "row",
    gap: 5,
    alignItems: "center",
  },
});
