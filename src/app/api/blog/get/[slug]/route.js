import connectDB from  "@/lib/dbconnection";
import Blog from "@/models/blogModel";
import { NextResponse } from "next/server";

export async function GET(req, { params }) {
  try {
    await connectDB();
  const { slug } = await params
    
    const blog = await Blog.findOne({ slug:slug });
    if (!blog) return NextResponse.json({ error: "Not found" }, { status: 404 });
    return NextResponse.json(blog);
  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
