import { Eye, MessageCircle, ThumbsUp } from "lucide-react";

type ArticleCardProps = {
    article: {
        author: {
            name: string;
            avatarUrl: string;
        };
        title: string;
        coverImage?: string; // Make coverImage optional
        tags: string[];
        readTime: number;
        views: string;
        reactions: number;
    };
};

export default function ArticleCard({ article }: ArticleCardProps) {
    return (
        <div className="border-t border-gray-600 bg-gray-800 p-4 transition-colors hover:bg-gray-700">
            {article.coverImage && (
                <img
                    src={article.coverImage}
                    alt={article.title}
                    className="mb-4 h-auto w-full rounded-md object-cover"
                    style={{ aspectRatio: "16 / 9" }}
                />
            )}
            <div className="flex items-center space-x-3">
                <img
                    className="h-8 w-8 rounded-full"
                    src={article.author.avatarUrl}
                    alt={`${article.author.name}'s avatar`}
                />
                <span className="text-sm font-medium text-gray-300">
                    @{article.author.name}
                </span>
            </div>
            <h2 className="my-3 text-xl font-bold leading-tight text-white sm:text-2xl">
                {article.title}
            </h2>
            <div className="mb-3 flex flex-wrap gap-2">
                {article.tags.map((tag) => (
                    <span
                        key={tag}
                        className="rounded bg-gray-700 px-2 py-1 text-xs font-medium text-gray-300"
                    >
                        #{tag}
                    </span>
                ))}
            </div>
            <div className="flex items-center space-x-4 text-sm text-gray-400">
                <span>{article.readTime} min read</span>
                <div className="flex items-center space-x-1">
                    <Eye className="h-4 w-4" />
                    <span>{article.views}</span>
                </div>
                <div className="flex items-center space-x-1">
                    <MessageCircle className="h-4 w-4" />
                    <span>{article.reactions}</span>
                </div>
                <div className="flex items-center space-x-1">
                    <ThumbsUp className="h-4 w-4" />
                </div>
            </div>
        </div>
    );
} 