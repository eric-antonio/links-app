import Categories from "@/components/categories";
import Link from "@/components/link";
import Option from "@/components/options";
import { colors } from "@/styles/colors";
import { AntDesign, MaterialIcons } from "@expo/vector-icons";
import { router } from "expo-router";
import React from "react";
import {
  FlatList,
  Image,
  Modal,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import styles from "./styles";

export default function Index() {
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Image source={require("@/assets/logo.png")} style={styles.logo} />
        <TouchableOpacity onPress={() => router.push("/add")}>
          <AntDesign name="plus" size={24} color={colors.green[300]} />
        </TouchableOpacity>
      </View>
      <Categories />

      <FlatList
        data={[1, 2, 3, 4, 5, 6, 7]}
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
      <Modal visible={false} transparent>
        <View style={styles.modal}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalCategory}>Curso</Text>
              <TouchableOpacity>
                <MaterialIcons
                  name="close"
                  size={24}
                  color={colors.gray[400]}
                />
              </TouchableOpacity>
            </View>
            <Text style={styles.modalLinkName}>React Native</Text>
            <Text style={styles.modalUrl}>https://reactnative.dev/</Text>
            <View style={styles.modalFooter}>
              <Option name="Excluir" icon="delete" variant="primary" />
              <Option name="Abrir" icon="language" variant="secondary" />
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}
