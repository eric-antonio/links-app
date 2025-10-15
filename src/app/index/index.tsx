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
  const [showModal, setShowModal] = React.useState(false);
  const [link, setLink] = React.useState<LinkStorage | null>(null);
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

  function handleDetails(selectedLink: LinkStorage): void {
    setShowModal(true);
    setLink(selectedLink);
  }

  async function handleDelete(id: string | undefined) {
    try {
      if (!id) return;

      Alert.alert(
        "Confirmar exclusão",
        "Tem certeza que deseja excluir este link?",
        [
          {
            text: "Cancelar",
            style: "cancel",
          },
          {
            text: "Sim, excluir",
            style: "destructive",
            onPress: async () => {
              try {
                await linkStorage.remove(id);
                await getLinks();
                setShowModal(false);
              } catch (error) {
                Alert.alert("Erro ao deletar o link");
              }
            },
          },
        ]
      );
    } catch (error) {
      Alert.alert("Erro ao deletar o link");
    }
  }

  async function handleOpenLink(url: string | undefined) {
    try {
      if (!url) return;
      await linkStorage.redirect(url);
    } catch (error) {
      Alert.alert("Erro ao abrir o link");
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
            onDetails={() => handleDetails(item)}
          />
        )}
        style={styles.links}
        contentContainerStyle={styles.linksContent}
        showsVerticalScrollIndicator={false}
      />
      <Modal visible={showModal} transparent animationType="slide">
        <View style={styles.modal}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalCategory}>{link?.category}</Text>
              <TouchableOpacity onPress={() => setShowModal(false)}>
                <MaterialIcons
                  name="close"
                  size={24}
                  color={colors.gray[400]}
                />
              </TouchableOpacity>
            </View>
            <Text style={styles.modalLinkName}>{link?.name}</Text>
            <Text style={styles.modalUrl}>{link?.url}</Text>
            <View style={styles.modalFooter}>
              <Option
                name="Excluir"
                icon="delete"
                variant="primary"
                onPress={() => handleDelete(link?.id)}
              />
              <Option
                name="Abrir"
                icon="language"
                variant="secondary"
                onPress={() => handleOpenLink(link?.url)}
              />
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}
