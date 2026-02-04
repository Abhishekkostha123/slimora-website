import connectDB from "@/lib/dbconnection";
import Blog from "@/models/blogModel";
import { NextResponse } from "next/server";

// 🔹 slug generator (safe)
function generateSlug(text) {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "") // remove special chars
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

export async function POST(req) {
  try {
    await connectDB();

    const body = await req.json();
    const {
      title,
      metaTitle,
      metaDescription,
      featuredImage,
      content,
      status = "published",
    } = body;

    // ❌ Validation
    if (!title || !content) {
      return NextResponse.json(
        { error: "Title and content are required" },
        { status: 400 }
      );
    }

    // 🔹 Generate slug
    let slug = generateSlug(title);

    // 🔹 Ensure unique slug
    let slugExists = await Blog.findOne({ slug });
    if (slugExists) {
      slug = `${slug}-${Date.now()}`;
    }

    // 🔹 Create blog
    const blog = await Blog.create({
      title,
      slug,
      metaTitle: metaTitle || title,
      metaDescription:
        metaDescription || content.replace(/<[^>]+>/g, "").slice(0, 160),
      featuredImage,
      content,
      status,
    });

    return NextResponse.json(
      {
        success: true,
        blog,
      },
      { status: 201 }
    );
  } catch (err) {
    console.error("BLOG CREATE ERROR:", err);

    return NextResponse.json(
      {
        success: false,
        error: "Internal server error",
      },
      { status: 500 }
    );
  }
}
