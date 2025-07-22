"use client";

import { useState } from "react";
import { UploadCloud } from "lucide-react";
import Header from "@/app/components/Header";
import RichTextEditor from "@/app/components/RichTextEditor";

export default function CreatePostPage() {
    const [title, setTitle] = useState("");
    const [content, setContent] = useState("");
    const [coverImageFile, setCoverImageFile] = useState<File | null>(null);
    const [previewUrl, setPreviewUrl] = useState<string | null>(null);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            setCoverImageFile(file);
            const url = URL.createObjectURL(file);
            setPreviewUrl(url);
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!title || !content) {
            setError("Title and content are required.");
            return;
        }
        setIsSubmitting(true);
        setError(null);

        try {
            const formData = new FormData();
            formData.append("title", title);
            formData.append("content", content);
            if (coverImageFile) {
                formData.append("coverImage", coverImageFile);
            }

            const response = await fetch("/api/posts", {
                method: "POST",
                body: formData, // Send FormData instead of JSON
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.error || "Something went wrong");
            }

            alert("Post created successfully!");
            // Redirect or clear form
        } catch (err) {
            const errorMessage =
                err instanceof Error ? err.message : "An unknown error occurred";
            setError(errorMessage);
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="flex min-h-screen flex-col">
            <Header />
            <main className="mx-auto w-full max-w-4xl flex-1 p-4 sm:p-6">
                <div className="space-y-6">
                    <h1 className="text-3xl font-bold text-white sm:text-4xl">
                        Create a New Post
                    </h1>
                    <form onSubmit={handleSubmit} className="space-y-8">
                        <div>
                            <label
                                htmlFor="cover-image"
                                className="mb-2 block text-sm font-medium text-gray-300"
                            >
                                Cover Image
                            </label>
                            <div className="mt-2 flex justify-center rounded-lg border border-dashed border-gray-600 px-6 py-10">
                                <div className="text-center">
                                    {previewUrl ? (
                                        <img
                                            src={previewUrl}
                                            alt="Cover preview"
                                            className="mx-auto h-48 w-auto"
                                        />
                                    ) : (
                                        <UploadCloud
                                            className="mx-auto h-12 w-12 text-gray-500"
                                            aria-hidden="true"
                                        />
                                    )}
                                    <div className="mt-4 flex text-sm leading-6 text-gray-400">
                                        <label
                                            htmlFor="file-upload"
                                            className="relative cursor-pointer rounded-md font-semibold text-hackernoon-green focus-within:outline-none focus-within:ring-2 focus-within:ring-green-500 focus-within:ring-offset-2 focus-within:ring-offset-gray-900 hover:text-green-400"
                                        >
                                            <span>Upload a file</span>
                                            <input
                                                id="file-upload"
                                                name="file-upload"
                                                type="file"
                                                className="sr-only"
                                                accept="image/*"
                                                onChange={handleFileChange}
                                            />
                                        </label>
                                        <p className="pl-1">or drag and drop</p>
                                    </div>
                                    <p className="text-xs leading-5 text-gray-400">
                                        PNG, JPG, GIF up to 10MB
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div>
                            <label
                                htmlFor="title"
                                className="block text-sm font-medium leading-6 text-gray-300"
                            >
                                Post Title
                            </label>
                            <div className="mt-2">
                                <input
                                    type="text"
                                    name="title"
                                    id="title"
                                    value={title}
                                    onChange={(e) => setTitle(e.target.value)}
                                    className="block w-full rounded-md border-0 bg-gray-700 py-1.5 text-white shadow-sm ring-1 ring-inset ring-gray-600 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-hackernoon-green sm:text-sm sm:leading-6"
                                    placeholder="My Awesome Tech Story"
                                    required
                                />
                            </div>
                        </div>

                        <div>
                            <label
                                htmlFor="content"
                                className="block text-sm font-medium leading-6 text-gray-300"
                            >
                                Content
                            </label>
                            <div className="mt-2">
                                <RichTextEditor
                                    value={content}
                                    onChange={setContent}
                                    placeholder="It all started with a single line of code..."
                                />
                            </div>
                        </div>

                        {error && <p className="text-sm text-red-500">Error: {error}</p>}

                        <div className="flex justify-end">
                            <button
                                type="submit"
                                disabled={isSubmitting}
                                className="rounded-md bg-hackernoon-green px-4 py-2 text-sm font-semibold text-black shadow-sm hover:bg-green-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-green-500 disabled:cursor-not-allowed disabled:opacity-50"
                            >
                                {isSubmitting ? "Publishing..." : "Publish Post"}
                            </button>
                        </div>
                    </form>
                </div>
            </main>
        </div>
    );
} 