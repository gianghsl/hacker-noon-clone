"use client";

import { useEffect, useState, useRef } from "react";
import { notFound } from "next/navigation";
import Header from "@/app/components/Header";
import { IPost } from "@/models/Post";
import Portal from "@/app/components/Portal";
import TextSelectionPopup from "@/app/components/TextSelectionPopup";

export default function StoryPage({ params }: { params: { slug: string } }) {
    const [post, setPost] = useState<IPost | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const popupRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const fetchPost = async () => {
            try {
                setLoading(true);
                const res = await fetch(`/api/posts/${params.slug}`);
                if (!res.ok) {
                    if (res.status === 404) {
                        notFound();
                    }
                    throw new Error("Failed to fetch post");
                }
                const data = await res.json();
                if (data.success) {
                    setPost(data.data);
                } else {
                    throw new Error(data.error || "Failed to fetch post");
                }
            } catch (err) {
                setError(err instanceof Error ? err.message : "An unknown error");
            } finally {
                setLoading(false);
            }
        };

        if (params.slug) {
            fetchPost();
        }
    }, [params.slug]);

    const handleMouseUp = () => {
        const selection = window.getSelection();
        const popup = popupRef.current;
        if (!popup) return;

        if (selection && selection.toString().trim().length > 0) {
            const range = selection.getRangeAt(0);
            const rect = range.getBoundingClientRect();

            if (rect.width > 0) {
                popup.style.display = "flex";
                popup.style.top = `${rect.top + window.scrollY}px`;
                popup.style.left = `${rect.left + rect.width / 2}px`;
            }
        } else {
            popup.style.display = "none";
        }
    };

    const handleMouseDown = () => {
        if (popupRef.current) {
            popupRef.current.style.display = "none";
        }
    };

    if (loading) {
        return (
            <div className="flex min-h-screen flex-col">
                <Header />
                <main className="flex-1 p-6 text-center">
                    <p>Loading post...</p>
                </main>
            </div>
        );
    }

    if (error) {
        return (
            <div className="flex min-h-screen flex-col">
                <Header />
                <main className="flex-1 p-6 text-center text-red-500">
                    <p>Error: {error}</p>
                </main>
            </div>
        )
    }

    if (!post) {
        return notFound();
    }

    return (
        <div className="flex min-h-screen flex-col">
            <Header />
            <Portal>
                <TextSelectionPopup ref={popupRef} />
            </Portal>
            <main
                className="mx-auto w-full max-w-4xl flex-1 p-4 sm:p-6"
                onMouseUp={handleMouseUp}
                onMouseDown={handleMouseDown}
            >
                <h1 className="mb-4 text-3xl font-bold text-white sm:text-4xl">
                    {post.title}
                </h1>
                {post.coverImage && (
                    <img
                        src={post.coverImage}
                        alt={post.title}
                        className="mb-6 h-auto w-full rounded-lg"
                    />
                )}
                <div
                    className="prose prose-lg prose-invert max-w-none"
                    dangerouslySetInnerHTML={{ __html: post.content }}
                />
            </main>
        </div>
    );
} 