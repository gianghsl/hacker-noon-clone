import { NextRequest, NextResponse } from "next/server";
import dbConnect from "@/lib/dbConnect";
import Post from "@/models/Post";

const generateSlug = (title: string) => {
    return (
        title
            .toLowerCase()
            .replace(/’/g, "")
            .replace(/[^\w\s-]/g, "")
            .replace(/[\s_-]+/g, "-")
            .replace(/^-+|-+$/g, "") +
        "-" +
        Date.now()
    ); // Add timestamp for uniqueness
};

export async function POST(request: NextRequest) {
    try {
        await dbConnect();

        const formData = await request.formData();
        const title = formData.get("title") as string;
        const content = formData.get("content") as string;
        const coverImageFile = formData.get("coverImage") as File | null;

        if (!title || !content) {
            return NextResponse.json(
                { success: false, error: "Title and content are required" },
                { status: 400 }
            );
        }

        let coverImageBase64: string | undefined;
        if (coverImageFile) {
            const buffer = Buffer.from(await coverImageFile.arrayBuffer());
            coverImageBase64 = `data:${coverImageFile.type
                };base64,${buffer.toString("base64")}`;
        }

        const slug = generateSlug(title);

        const newPost = new Post({
            title,
            content,
            slug,
            coverImage: coverImageBase64,
        });

        await newPost.save();

        return NextResponse.json(
            { success: true, data: newPost },
            { status: 201 }
        );
    } catch (error) {
        const errorMessage =
            error instanceof Error ? error.message : "Unknown error";
        return NextResponse.json(
            { success: false, error: errorMessage },
            { status: 500 }
        );
    }
}

export async function GET() {
    try {
        await dbConnect();

        const posts = await Post.find({}).sort({ createdAt: -1 }); // Sort by newest

        return NextResponse.json({ success: true, data: posts }, { status: 200 });
    } catch (error) {
        const errorMessage =
            error instanceof Error ? error.message : "Unknown error";
        return NextResponse.json(
            { success: false, error: errorMessage },
            { status: 500 }
        );
    }
} 