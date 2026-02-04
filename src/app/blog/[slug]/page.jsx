import DOMPurify from "isomorphic-dompurify";
import Image from "next/image";
import { notFound } from "next/navigation";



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

async function getBlog(slug) {
  const res = await fetch(
    `${process.env.NEXT_PUBLIC_BASE_URL}/api/blog/get/${slug}`,
    { cache: "no-store" }
  );

  if (!res.ok) return null;
  return res.json();
}

export default async function BlogPage(  { params}){

  const { slug } = await params

  const blog = await getBlog(slug);
  if (!blog) notFound();

const safeHTML = DOMPurify.sanitize(blog.content, {
  FORBID_ATTR: ["style"],
});


  return (<>

  <article className="bg-white w-full min-h-screen">
      {/* Featured Image */}
      {blog.featuredImage?.url && (
        <div className="relative w-full h-[50vh] md:h-[60vh] lg:h-[70vh]">
          <Image
            src={blog.featuredImage.url}
            alt={blog.title}
            fill
            priority
            className="object-cover"
          />
        </div>
      )}

      {/* Blog Content */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900">
          {blog.title}
        </h1>

<div
  className="
    prose max-w-none mt-10

    prose-h1:text-4xl sm:prose-h1:text-5xl lg:prose-h1:text-6xl
    prose-h2:text-3xl sm:prose-h2:text-4xl lg:prose-h2:text-5xl
    prose-h3:text-2xl sm:prose-h3:text-3xl
    prose-h4:text-xl sm:prose-h4:text-2xl
    prose-h5:text-lg
    prose-h6:text-base

    prose-p:text-base sm:prose-p:text-lg lg:prose-p:text-xl
    prose-p:leading-7 sm:prose-p:leading-8

    prose-img:rounded-xl
    prose-img:my-6
  "
  dangerouslySetInnerHTML={{ __html: safeHTML }}
/>
</div>
    </article>
    </>
  );
}
