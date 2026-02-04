import BlogGridClient from "./BlogGridClient";

async function getBlogs() {
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_BASE_URL}/api/blog/get-all`,
    { cache: "no-store" }
  );

  if (!res.ok) {
    throw new Error("Failed to fetch blogs");
  }

  return res.json();
}

export default async function BlogSection() {
  const blogs = await getBlogs();

  return <BlogGridClient blogs={blogs} />;
}
