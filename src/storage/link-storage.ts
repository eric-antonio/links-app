import AsyncStorage from "@react-native-async-storage/async-storage";
import { Linking } from "react-native";
const LINK_STORAGE_KEY = "links-storage";

export type LinkStorage = {
  id: string;
  url: string;
  name: string;
  category: string;
};

async function get(): Promise<LinkStorage[]> {
  const storage = await AsyncStorage.getItem(LINK_STORAGE_KEY);
  const response = storage ? (JSON.parse(storage) as LinkStorage[]) : [];
  return response;
}

async function save(links: LinkStorage[]) {
  try {
    const storage = await get();
    const updatedLinks = JSON.stringify([...links, ...storage]);
    await AsyncStorage.setItem(LINK_STORAGE_KEY, updatedLinks);
  } catch (error) {
    throw error;
  }
}

async function remove(id: string) {
  try {
    const storage = await get();
    const updatedLinks = storage.filter((link) => link.id !== id);
    await AsyncStorage.setItem(LINK_STORAGE_KEY, JSON.stringify(updatedLinks));
  } catch (error) {
    throw error;
  }
}

async function redirect(url: string) {
  try {
    const storage = await get();
    const link = storage.find((link) => link.url === url);
    if (!link) throw new Error("Link não encontrado");
    const canOpen = await Linking.canOpenURL(url);
    if (!canOpen) throw new Error("URL inválida ou não pode ser aberta");
    await Linking.openURL(url);
  } catch (error) {
    throw error;
  }
}

export const linkStorage = {
  get,
  save,
  remove,
  redirect,
};
