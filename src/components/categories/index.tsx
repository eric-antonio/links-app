import { categories } from "@/utils/categories";
import React from "react";
import { FlatList } from "react-native";
import { Category } from "../category";
import styles from "./styles";

export default function Categories() {
  return (
    <FlatList
      data={categories}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => (
        <Category isSelected={false} icon={item.icon} name={item.name} />
      )}
      horizontal
      showsHorizontalScrollIndicator={false}
      style={styles.container}
      contentContainerStyle={styles.content}
    />
  );
}
