export async function generateMetadata({ params }) {
  const { slug } =await params;
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_BASE_URL}/api/blog/get/${slug}`,
    { cache: "no-store" }
  );

  if (!res.ok) {
    return {
      title: "Blog Not Found",
    };
  }

  const blog = await res.json();
  console.log(slug)
  return {
    title: blog.metaTitle || blog.title,
    description: blog.metaDescription || blog.excerpt,

    openGraph: {
      title: blog.metaTitle || blog.title,
      description: blog.metaDescription,
      images: [
        {
          url: blog.coverImage,
          width: 1200,
          height: 630,
        },
      ],
    },
  };
}
