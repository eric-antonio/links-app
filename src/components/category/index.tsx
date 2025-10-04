import { colors } from "@/styles/colors";
import { AntDesign } from "@expo/vector-icons";
import React from "react";
import { Pressable, PressableProps, Text } from "react-native";
import styles from "./styles";

type CategoryProps = PressableProps & {
  name: string;
  isSelected: boolean;
  icon: React.ComponentProps<typeof AntDesign>["name"];
};

export function Category({ name, icon, isSelected, ...rest }: CategoryProps) {
  const color = isSelected ? colors.green[300] : colors.gray[400];
  return (
    <Pressable style={styles.container} {...rest}>
      <AntDesign name={icon} size={14} color={color} />
      <Text style={[styles.name, { color }]}>{name}</Text>
    </Pressable>
  );
}
