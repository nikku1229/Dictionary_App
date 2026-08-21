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

  recentHeader: {
    flexDirection: "row",
    gap: 10,
    justifyContent: "space-between",
    paddingBottom: 20,
  },

  recentDeleteBtn: {
    flexDirection: "row",
    gap: 5,
    backgroundColor: "#cb4848",
    padding: 2,
    borderRadius: 5,

    textColor: {
      color: "#fff",
      fontSize: 12,
    },
  },

  recentTitle: {
    fontSize: 16,
    textTransform: "uppercase",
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
      textTransform: "capitalize",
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

  resultContainer: {
    flex: 1,
    gap: 10,
  },

  resultBackBtn: {
    flexDirection: "row",
    alignItems: "center",
    gap: 5,
    backgroundColor: "#f4f4f4",
    padding: 5,
    borderRadius: 10,
    width: "20%",
  },

  resultWordTitle: {
    flexDirection: "row",
    alignItems: "center",
    gap: 20,
    paddingTop: 10,

    resultWord: {
      flex: 1,
      gap: 6,
    },

    word: {
      fontSize: 30,
      textTransform: "capitalize",
      fontWeight: 600,
    },

    metaWord: {
      color: "#555",
    },

    transalteWord: {
      fontSize: 22,
    },

    posContainer: {
      flexDirection: "row",
      gap: 5,
      flexWrap: "wrap",
    },

    voiceBtn: {
      marginRight: 20,
      backgroundColor: "#f4f4f4",
      padding: 10,
      borderRadius: 50,
    },
  },

  list: {
    backgroundColor: "#f4f4f4",
    padding: 5,
    borderRadius: 10,
  },

  sectionTitle: {
    fontSize: 16,
    fontWeight: 600,
    textTransform: "uppercase",
  },

  sectionContainer: {
    paddingTop: 20,
    gap: 15,
  },

  meaningListContainer: {
    gap: 10,
  },

  meaningList: {
    marginLeft: 10,
    paddingLeft: 10,
    borderLeftWidth: 2,
  },

  exampleList: {
    gap: 6,
    flexDirection: "row",
    paddingLeft: 10,
  },

  sectionList: {
    gap: 6,
    flexDirection: "row",
    paddingLeft: 10,
    flexWrap: "wrap",
  },

  footerBtns: {
    flexDirection: "row",
    gap: 15,
    marginBottom: 20,
  },

  footerbtn: {
    padding: 15,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
    borderRadius: 15,
  },

  primarybtn: {
    backgroundColor: "#007AFF",

    btnText: {
      fontSize: 16,
      color: "#fff",
    },
  },

  secondarybtn: {
    backgroundColor: "#f4f4f4",
    btnText: {
      fontSize: 16,
    },
  },
});
