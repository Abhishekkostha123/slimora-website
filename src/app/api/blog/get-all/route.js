import connectDB from "@/lib/dbconnection";
import Blog from "@/models/blogModel";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    await connectDB();
    const blogs = await Blog.find({ status: "published" }).sort({ createdAt: -1 });
    console.log(blogs)
    return NextResponse.json(blogs);
  } catch (err) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
