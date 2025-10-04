import { colors } from "@/styles/colors";
import { AntDesign } from "@expo/vector-icons";
import React from "react";
import { Pressable, Text } from "react-native";
import styles from "./styles";

export function Category() {
  return (
    <Pressable style={styles.container}>
      <AntDesign name="code" size={16} color={colors.gray[400]} />
      <Text style={styles.name}>Projectos</Text>
    </Pressable>
  );
}
