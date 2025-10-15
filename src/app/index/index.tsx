import Categories from "@/components/categories";
import Link from "@/components/link";
import Option from "@/components/options";
import { LinkStorage, linkStorage } from "@/storage/link-storage";
import { colors } from "@/styles/colors";
import { categories } from "@/utils/categories";
import { AntDesign, MaterialIcons } from "@expo/vector-icons";
import { router, useFocusEffect } from "expo-router";
import React, { useCallback } from "react";
import {
  Alert,
  FlatList,
  Image,
  Modal,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import styles from "./styles";

export default function Index() {
  const [category, setCategory] = React.useState(categories[0].name);
  const [links, setLinks] = React.useState<LinkStorage[]>([]);

  async function getLinks() {
    try {
      const response = await linkStorage.get();

      const filteredLinks = response.filter(
        (link) => link.category === category
      );
      setLinks(filteredLinks);
    } catch (error) {
      Alert.alert("Erro ao carregar os links");
    }
  }

  useFocusEffect(
    useCallback(() => {
      getLinks();
    }, [category])
  );
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Image source={require("@/assets/logo.png")} style={styles.logo} />
        <TouchableOpacity onPress={() => router.push("/add")}>
          <AntDesign name="plus" size={24} color={colors.green[300]} />
        </TouchableOpacity>
      </View>
      <Categories selected={category} onChange={setCategory} />

      <FlatList
        data={links}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <Link
            name={item.name}
            url={item.url}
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
