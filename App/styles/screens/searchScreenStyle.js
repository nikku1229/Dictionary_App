import { StyleSheet } from "react-native";

export const searchScreenStyle = StyleSheet.create({
  container: {
    backgroundColor: "white",
    paddingTop: 10,
    paddingHorizontal: 15,
  },

  inputTrigger: {
    position: "relative",
    flexDirection: "row",
    width: "100%",
  },

  searchInput: {
    width: "100%",
    position: "relative",
    borderColor: "#999",
    color: "#000",
    borderWidth: 1,
    borderRadius: 20,
    paddingLeft: 35,
    paddingRight: 40,
    zIndex: 0,
  },

  inputSearchIcon: {
    left: 10,
  },

  inputArrowIcon: {
    right: 10,
    zIndex: 1,
  },

  recentTrigger: {
    paddingTop: 40,
    paddingBottom: 10,
  },

  recentTitle: {
    fontSize: 16,
    textTransform: "uppercase",
    paddingBottom: 20,
  },

  recentList: {
    gap: 5,
  },

  recentListCard: {
    flexDirection: "row",
    backgroundColor: "#fbfbfb",
    padding: 10,
    borderRadius: 10,
    alignItems: "center",
    gap: 15,

    recentListText: {
      fontSize: 18,
      flex: 1,
    },

    recentListIcon: {
      padding: 10,
      backgroundColor: "#f0f0f0",
      borderRadius: 10,
    },
  },

  emptyList: {
    alignItems: "center",
    justifyContent: "center",
    marginTop: 50,
    gap: 5,

    emptyListText: {
      fontSize: 18,
    },
  },
});
