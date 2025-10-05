import Categories from "@/components/categories";
import Link from "@/components/link";
import { colors } from "@/styles/colors";
import { AntDesign } from "@expo/vector-icons";
import React from "react";
import { FlatList, Image, TouchableOpacity, View } from "react-native";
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
      <Categories />

      <FlatList
        data={[1, 2, 3, 4]}
        keyExtractor={(item) => item.toString()}
        renderItem={({ item }) => (
          <Link
            name="Éric António"
            url="https://ericantonio.com.mz"
            onDetails={() => console.log("Link details")}
          />
        )}
        style={styles.links}
        contentContainerStyle={styles.linksContent}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}
