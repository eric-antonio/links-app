import { categories } from "@/utils/categories";
import React from "react";
import { FlatList } from "react-native";
import { Category } from "../category";
import styles from "./styles";
type CategoriesProps = {
  selected: string;
  onChange: (categoryId: string) => void;
};

export default function Categories({ selected, onChange }: CategoriesProps) {
  return (
    <FlatList
      data={categories}
      keyExtractor={(item) => item.id}
      renderItem={({ item }) => (
        <Category
          isSelected={item.name === selected}
          icon={item.icon}
          name={item.name}
          onPress={() => onChange(item.name)}
        />
      )}
      horizontal
      showsHorizontalScrollIndicator={false}
      style={styles.container}
      contentContainerStyle={styles.content}
    />
  );
}
