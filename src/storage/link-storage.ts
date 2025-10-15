import AsyncStorage from "@react-native-async-storage/async-storage";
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

export const linkStorage = {
  get,
  save,
};
