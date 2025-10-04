import { Category } from "@/components/category";
import { colors } from "@/styles/colors";
import { AntDesign } from "@expo/vector-icons";
import React from "react";
import { Image, TouchableOpacity, View } from "react-native";
import styles from "./styles";

export default function Index() {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Image source={require("@/assets/logo.png")} style={styles.logo} />
        <TouchableOpacity>
          <AntDesign name="plus" size={24} color={colors.green[300]} />
        </TouchableOpacity>
      </View>
      <Category name="Projectos" icon="code" isSelected />
      <Category name="Videos" icon="video-camera" isSelected={false} />
      <Category name="Artigos" icon="file-text" isSelected={false} />
    </View>
  );
}
