import { colors } from "@/styles/colors";
import { StyleSheet } from "react-native";
const styles = StyleSheet.create({
  conatiner: {
    flex: 1,
    padding: 62,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 24,
    marginBottom: 32,
  },
  title: {
    color: colors.gray[200],
    fontSize: 24,
    fontWeight: 600,
  },
  label: {
    color: colors.gray[200],
    fontSize: 14,
    paddingHorizontal: 24,
  },
});
export default styles;
