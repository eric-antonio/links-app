import Button from "@/components/button";
import Categories from "@/components/categories";
import Input from "@/components/input";
import { linkStorage } from "@/storage/link-storage";
import { colors } from "@/styles/colors";
import { MaterialIcons } from "@expo/vector-icons";
import { router } from "expo-router";
import React, { useState } from "react";
import { Alert, Text, TouchableOpacity, View } from "react-native";
import styles from "./styles";

export default function Add() {
  const [name, setName] = useState("");
  const [link, setLink] = useState("");
  const [category, setCategory] = useState("");

  const handlleAdd = async () => {
    try {
      if (!name.trim() && !link.trim() && !category.trim()) {
        return Alert.alert(" Selecione uma Categoria e preencha os campos");
      }
      await linkStorage.save([
        {
          id: new Date().getTime().toString(),
          name,
          url: link,
          category,
        },
      ]);
      Alert.alert("Seucesso", "Link adicionado com sucesso", [
        { text: "OK", onPress: () => router.back() },
      ]);
    } catch (error) {
      Alert.alert("Erro", "Não foi possível adicionar o link");
      console.log(error);
    }
  };
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <MaterialIcons
            name="arrow-back-ios"
            size={24}
            color={colors.gray[400]}
          />
        </TouchableOpacity>
        <Text style={styles.title}>Novo</Text>
      </View>
      <Text style={styles.label}>Selecione Uma Categoria</Text>
      <Categories selected={category} onChange={setCategory} />
      <View style={styles.form}>
        <Input placeholder="Nome" onChangeText={setName} autoCorrect={false} />
        <Input
          placeholder="URL"
          onChangeText={setLink}
          autoCorrect={false}
          autoCapitalize="none"
        />
        <Button title="Adicionar" onPress={handlleAdd} />
      </View>
    </View>
  );
}
