import { MaterialIcons } from "@expo/vector-icons";

type Category = {
  id: string;
  name: string;
  icon: keyof typeof MaterialIcons.glyphMap;
};
export const categories: Category[] = [
  { id: "1", name: "Curso", icon: "code" },
  { id: "2", name: "Projecto", icon: "folder" },
  { id: "3", name: "Artigo", icon: "newspaper" },
  { id: "4", name: "Vídeo", icon: "ondemand-video" },
  { id: "5", name: "Podcast", icon: "podcasts" },
  { id: "6", name: "Documentação", icon: "content-paste" },
];
