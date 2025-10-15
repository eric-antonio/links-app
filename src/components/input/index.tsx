import React from "react";
import { TextInput, TextInputProps } from "react-native";

import { styles } from "./styles";
import { colors } from "@/styles/colors";

export default function Input({ ...rest }: TextInputProps) {
  return <TextInput {...rest}  placeholderTextColor={colors.gray[400]} style={styles.container} />;
}
