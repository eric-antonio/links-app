import { colors } from "@/styles/colors";
import { MaterialIcons } from "@expo/vector-icons";
import React from "react";
import { Text, TouchableOpacity, TouchableOpacityProps } from "react-native";
import { styles } from "./styles";
type OptionsProps = TouchableOpacityProps & {
  name: string;
  icon: keyof typeof MaterialIcons.glyphMap;
  variant?: "primary" | "secondary";
};

export default function Option({
  name,
  icon,
  variant = "primary",
  ...rest
}: OptionsProps) {
  return (
    <TouchableOpacity style={styles.container} {...rest}>
      <MaterialIcons
        name={icon}
        size={20}
        color={variant === "primary" ? colors.green[300] : colors.gray[400]}
      />
      <Text
        style={{
          color: variant === "primary" ? colors.green[300] : colors.gray[400],
        }}
      >
        {name}
      </Text>
    </TouchableOpacity>
  );
}
