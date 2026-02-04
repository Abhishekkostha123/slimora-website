import connectDB from  "@/lib/dbconnection";
import Blog from "@/models/blogModel";
import { NextResponse } from "next/server";

export async function PUT(req, { params }) {
  try {
    await connectDB();
    const body = await req.json();

    const blog = await Blog.findById(params.id);
    if (!blog) return NextResponse.json({ error: "Not found" }, { status: 404 });

    const { title, metaTitle, metaDescription, featuredImage, content, status } = body;

    blog.title = title || blog.title;
    blog.metaTitle = metaTitle || blog.metaTitle;
    blog.metaDescription = metaDescription || blog.metaDescription;
    blog.featuredImage = featuredImage || blog.featuredImage;
    blog.content = content || blog.content;
    blog.status = status || blog.status;

    await blog.save();
    return NextResponse.json(blog);
  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
