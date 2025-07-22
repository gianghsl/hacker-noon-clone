import mongoose, { Document, Schema } from "mongoose";

export interface IPost extends Document {
    title: string;
    content: string;
    coverImage?: string; // URL to the image
    slug: string;
}

const PostSchema: Schema = new Schema(
    {
        title: { type: String, required: true },
        content: { type: String, required: true },
        coverImage: { type: String },
        slug: { type: String, required: true, unique: true },
    },
    { timestamps: true }
);

export default mongoose.models.Post ||
    mongoose.model<IPost>("Post", PostSchema); 