export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  category: string;
};

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "plain-english-outreach-planning",
    title: "Why we designed Leadflow around a chat, not a query builder",
    excerpt:
      "Filter builders optimize for people who already know exactly what they want. Most outreach starts messier than that — here's why Leadflow starts with a conversation instead.",
    date: "2026-07-14",
    readTime: "5 min read",
    category: "Product",
  },
  {
    slug: "from-apollo-search-to-booked-call",
    title: "From Apollo search to booked call: a full Leadflow run-through",
    excerpt:
      "A walkthrough of one real (anonymized) private-beta campaign — from the first plain-English brief to the reply that turned into a booked call.",
    date: "2026-06-02",
    readTime: "7 min read",
    category: "Case study",
  },
];
