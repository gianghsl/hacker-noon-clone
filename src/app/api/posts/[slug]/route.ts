import { NextRequest, NextResponse } from "next/server";
import dbConnect from "@/lib/dbConnect";
import Post from "@/models/Post";

export async function GET(
    _request: NextRequest,
    { params }: { params: { slug: string } }
) {
    const { slug } = params;

    try {
        await dbConnect();

        const post = await Post.findOne({ slug });

        if (!post) {
            return NextResponse.json(
                { success: false, error: "Post not found" },
                { status: 404 }
            );
        }

        return NextResponse.json({ success: true, data: post }, { status: 200 });
    } catch (error) {
        const errorMessage =
            error instanceof Error ? error.message : "Unknown error";
        return NextResponse.json(
            { success: false, error: errorMessage },
            { status: 500 }
        );
    }
} 