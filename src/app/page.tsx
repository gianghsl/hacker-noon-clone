"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import ArticleCard from "./components/ArticleCard";
import Header from "./components/Header";
import { IPost } from "@/models/Post";

export default function Home() {
  const [articles, setArticles] = useState<IPost[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        setLoading(true);
        const res = await fetch("/api/posts");
        const data = await res.json();
        if (data.success) {
          setArticles(data.data);
        }
      } catch (error) {
        console.error("Failed to fetch posts:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchPosts();
  }, []);

  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="mx-auto w-full max-w-4xl flex-1 p-4 sm:p-6">
        <div className="flex flex-col">
          {loading ? (
            <p className="text-center">Loading articles...</p>
          ) : articles.length > 0 ? (
            articles.map((article) => (
              <Link key={article.slug} href={`/story/${article.slug}`}>
                <ArticleCard
                  article={{
                    author: {
                      name: "demo-user",
                      avatarUrl: "https://picsum.photos/seed/10/800/400",
                    },
                    title: article.title,
                    coverImage: article.coverImage, // Pass the cover image
                    tags: ["tech", "dev"], // Placeholder tags
                    readTime: Math.ceil(article.content.length / 1500), // Approximate read time
                    views: "0", // Placeholder
                    reactions: 0, // Placeholder
                  }}
                />
              </Link>
            ))
          ) : (
            <p className="text-center">No articles found.</p>
          )}
        </div>
      </main>
    </div>
  );
}
