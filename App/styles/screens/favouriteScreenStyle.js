import { StyleSheet } from "react-native";

export const favouriteScreenStyle = StyleSheet.create({
  header: {
    paddingBottom: 10,
    flexDirection: "row",
    gap: 4,
    alignItems: "center",

    text: {
      fontSize: 18,
    },
  },

  favouriteLists: {
    flex: 1,
    marginBottom: 10,
  },
});
