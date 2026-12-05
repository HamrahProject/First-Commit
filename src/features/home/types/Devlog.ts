export type DevlogAccent = "blue" | "teal" | "red" | "navy";

export type DevlogItem = {
  id: string;
  category: string;
  dateTime: string;
  dateLabel: string;
  title: string;
  excerpt: string;
  accent: DevlogAccent;
  author: {
    name: string;
    image: string;
  };
};
