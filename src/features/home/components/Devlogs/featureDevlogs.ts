import type { DevlogItem } from "../../types/Devlog";

const authorImageUrl = new URL(
  "../../../../assets/images/Mousavi.jpg",
  import.meta.url,
).href;

export const featureDevlogs: DevlogItem[] = [
  {
    id: "feature-architecture-elena",
    category: "Frontend Architecture",
    dateTime: "2026-11-29",
    dateLabel: "2026.11.29",
    title: "Understanding Feature-Based Architecture",
    excerpt:
      "A closer look at organizing frontend applications around features rather than file types. some blah blah to make this longer and make in three line. still trying to make it longer.",
    accent: "blue",
    author: { name: "Eleena Hozhabri", image: authorImageUrl },
  },
  {
    id: "feature-architecture-Sara",
    category: "Frontend Architecture",
    dateTime: "2026-11-29",
    dateLabel: "2026.11.29",
    title: "Understanding Feature-Based Architecture",
    excerpt:
      "A closer look at organizing frontend applications around features rather than file types. some blah blah to make this longer and make in three line. still trying to make it longer.",
    accent: "teal",
    author: { name: "Sara MoradKhani", image: authorImageUrl },
  },
  {
    id: "feature-architecture-Mahsa",
    category: "Frontend Architecture",
    dateTime: "2026-11-29",
    dateLabel: "2026.11.29",
    title: "Understanding Feature-Based Architecture",
    excerpt:
      "A closer look at organizing frontend applications around features rather than file types. some blah blah to make this longer and make in three line. still trying to make it longer.",
    accent: "red",
    author: { name: "Mahsa mousavinia", image: authorImageUrl },
  },
  {
    id: "feature-architecture-Yasaman",
    category: "Frontend Architecture",
    dateTime: "2026-11-29",
    dateLabel: "2026.11.29",
    title: "Understanding Feature-Based Architecture",
    excerpt:
      "A closer look at organizing frontend applications around features rather than file types. some blah blah to make this longer and make in three line. still trying to make it longer.",
    accent: "navy",
    author: { name: "Yasaman Nasiri", image: authorImageUrl },
  },
];
