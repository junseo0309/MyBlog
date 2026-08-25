import type { Post } from "@/types/post";

export const posts: Post[] = [
  {
    id: "1",
    title: "Spring IoC와 DI",
    slug: "spring-ioc-di",
    summary: "IoC와 DI의 개념을 정리한 글입니다.",
    date: "2026-08-19",
    category: "Backend",
    tags: ["Spring", "Java"],
  },
  {
    id: "2",
    title: "Next.js App Router",
    slug: "nextjs-app-router",
    summary: "Next.js App Router의 기본 구조를 정리했습니다.",
    date: "2026-08-18",
    category: "Frontend",
    tags: ["Next.js", "React"],
  },
];