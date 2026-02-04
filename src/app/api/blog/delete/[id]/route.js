import connectDB from "@/lib/dbconnection";
import Blog from "@/models/blogModel";
import cloudinary from "@/lib/cloudinary";
import { NextResponse } from "next/server";

export async function DELETE(_, { params }) {
  try {
    await connectDB();
    const blog = await Blog.findById(params.id);
    if (!blog) return NextResponse.json({ error: "Not found" }, { status: 404 });

    // Delete images from Cloudinary
    if (blog.featuredImage?.public_id) await cloudinary.uploader.destroy(blog.featuredImage.public_id);
    if (blog.images?.length) {
      for (let img of blog.images) {
        if (img.public_id) await cloudinary.uploader.destroy(img.public_id);
      }
    }

    await blog.deleteOne();
    return NextResponse.json({ success: true });
  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
