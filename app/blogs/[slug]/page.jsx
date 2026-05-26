import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Link from "next/link";
import { Facebook, Twitter, Linkedin, MessageCircle } from "lucide-react";

/* =========================
   FETCH BLOG
========================= */
async function getBlog(slug) {
  const res = await fetch(
    `https://test.edu2all.in/blog/api/blogs/${slug}`,
    { cache: "no-store" }
  );

  if (!res.ok) {
    throw new Error("Failed to fetch blog");
  }

  const contentType = res.headers.get("content-type");
  if (!contentType || !contentType.includes("application/json")) {
    const text = await res.text();
    console.error("Non-JSON response:", text);
    throw new Error("API did not return JSON");
  }

  return res.json();
}

/* =========================
   FETCH RECENT BLOGS
========================= */
async function getRecentBlogs() {
  try {
    const res = await fetch(
      `https://test.edu2all.in/blog/api/blogs/public?page=1&limit=5`,
      { cache: "no-store" }
    );
    if (!res.ok) return [];
    const data = await res.json();
    return data.data || data || [];
  } catch {
    return [];
  }
}

/* =========================
   FETCH ALL CATEGORIES
========================= */
async function getCategories() {
  try {
    const res = await fetch(
      `https://test.edu2all.in/blog/api/admin/categories`,
      { cache: "no-store" }
    );
    if (!res.ok) return [];
    const data = await res.json();
    return data.data || [];
  } catch {
    return [];
  }
}

/* =========================
   PAGE
========================= */
export default async function BlogDetail({ params }) {
  const { slug } = params;
  const [blog, recentBlogs, categories] = await Promise.all([
    getBlog(slug),
    getRecentBlogs(),
    getCategories(),
  ]);

  /* =========================
     CLEAN CONTENT
  ========================= */
  const cleanContent = (blog?.content || "")
    .replace(/<p><br><\/p>/g, "")
    .replace(/<p>\s*<\/p>/g, "")
    .replace(/<br>\s*<br>/g, "<br>");

  /* =========================
     CATEGORIES
  ========================= */
  const totalCategories = categories.length;

  /* =========================
     SHARE URLS
  ========================= */
  const baseUrl = "https://test.edu2all.in";
  const blogUrl = `${baseUrl}/blogs/public/${slug}`;
  const shareUrls = {
    facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(blogUrl)}`,
    twitter: `https://twitter.com/intent/tweet?url=${encodeURIComponent(blogUrl)}&text=${encodeURIComponent(blog?.title || "")}`,
    linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(blogUrl)}`,
    whatsapp: `https://api.whatsapp.com/send?text=${encodeURIComponent(`${blog?.title || ""} ${blogUrl}`)}`,
  };

  const categoryName = blog?.category
    ? blog.category.charAt(0).toUpperCase() + blog.category.slice(1)
    : "N/A";

  const API_BASE_URL = "https://test.edu2all.in/blog";

  const featureImageUrl = blog?.featureImage
    ? `${API_BASE_URL}/${blog.featureImage}`
    : "https://images.unsplash.com/photo-1488590528505-98d2b5aba04b?w=800&q=80";

  /* Filter recent blogs to exclude current */
  const sidebarRecent = recentBlogs
    .filter((b) => b.slug !== slug)
    .slice(0, 3);

  /* All news (different set) */
  const allNewsList = recentBlogs
    .filter((b) => b.slug !== slug)
    .slice(0, 4);

  return (
    <>
      <Header />

      {/* ================= HERO ================= */}
      <div className="relative h-[350px] w-full flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-[#02154F] to-[#FE344C]" />

        {blog?.featureImage && (
          <img
            src={featureImageUrl}
            alt={blog.title}
            className="absolute inset-0 w-full h-full object-cover opacity-20"
          />
        )}

        <div className="absolute inset-0 bg-black/30" />

        <div className="relative w-full text-center text-white px-4 max-w-4xl mx-auto pb-10">
          <span className="inline-block bg-white/20 backdrop-blur px-4 py-1 rounded-full text-sm font-semibold mb-4">
            {categoryName}
          </span>
          <h1 className="text-3xl md:text-5xl font-bold leading-tight mb-4">
            {blog?.title}
          </h1>
        </div>
      </div>

      {/* ================= MAIN LAYOUT: LEFT CONTENT + RIGHT SIDEBAR ================= */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="flex flex-col lg:flex-row gap-10">

          {/* ====== LEFT COLUMN (Content) ====== */}
          <div className="w-full lg:w-[65%]">
            {/* Large Feature Image */}
            <div className="w-full rounded-xl overflow-hidden mb-5 border border-gray-200">
              <img
                src={featureImageUrl}
                alt={blog?.title || "Blog Image"}
                className="w-full h-[350px] md:h-[450px] object-cover"
              />
            </div>

            {/* Author and Date below Image */}
            <div className="flex items-center gap-3 mb-8 text-sm text-gray-800 font-semibold">
              <span>{blog?.author || "Bimal Kumar Sharma"}</span>
              <span className="w-1 h-1 rounded-full bg-[#FE344C]"></span>
              <span className="text-gray-500">
                {blog?.createdAt
                  ? new Date(blog?.createdAt).toDateString()
                  : "Mon Feb 02 2026"}
              </span>
            </div>

            {/* Blog Content */}
            <article
              className="blog-html-content max-w-none text-[16px] text-gray-700 leading-[1.8]"
              dangerouslySetInnerHTML={{ __html: cleanContent }}
            />

            {/* Tags */}
            {blog?.tags?.length > 0 && (
              <div className="mt-10 flex flex-wrap gap-3">
                {blog.tags.map((tag, i) => (
                  <span
                    key={i}
                    className="px-4 py-1.5 rounded-full bg-gray-100 hover:bg-gray-200 transition text-sm text-gray-700"
                  >
                    #{tag.trim()}
                  </span>
                ))}
              </div>
            )}

            {/* Author Card */}
            <div className="mt-12 p-6 rounded-xl bg-gray-50 border border-gray-100 flex items-center gap-4">
              <div className="w-14 h-14 rounded-full bg-gradient-to-r from-[#02154F] to-[#FE344C] flex items-center justify-center text-white font-bold text-xl flex-shrink-0">
                {blog?.author?.[0] || "A"}
              </div>
              <div>
                <p className="font-semibold text-gray-900">{blog?.author}</p>
                <p className="text-sm text-gray-500">Author of this article</p>
              </div>
            </div>

            {/* Bottom Share */}
            <div className="mt-12 border-t pt-8">
              <p className="font-semibold text-lg mb-4 text-gray-900">Share this post</p>
              <div className="flex flex-wrap gap-3">
                <a href={shareUrls.facebook} target="_blank" rel="noopener noreferrer"
                  className="flex items-center gap-2 px-4 py-2 rounded-lg bg-blue-600 text-white text-sm hover:opacity-90 transition">
                  <Facebook size={16} /> Facebook
                </a>
                <a href={shareUrls.twitter} target="_blank" rel="noopener noreferrer"
                  className="flex items-center gap-2 px-4 py-2 rounded-lg bg-sky-500 text-white text-sm hover:opacity-90 transition">
                  <Twitter size={16} /> Twitter
                </a>
                <a href={shareUrls.linkedin} target="_blank" rel="noopener noreferrer"
                  className="flex items-center gap-2 px-4 py-2 rounded-lg bg-blue-700 text-white text-sm hover:opacity-90 transition">
                  <Linkedin size={16} /> LinkedIn
                </a>
                <a href={shareUrls.whatsapp} target="_blank" rel="noopener noreferrer"
                  className="flex items-center gap-2 px-4 py-2 rounded-lg bg-green-600 text-white text-sm hover:opacity-90 transition">
                  <MessageCircle size={16} /> WhatsApp
                </a>
              </div>
            </div>
          </div>

          {/* ====== RIGHT SIDEBAR ====== */}
          <aside className="w-full lg:w-[35%]">
            {/* ---- Recent News ---- */}
            {/* ---- Recent News ---- */}
            <div className="mb-8 p-6 bg-white border border-gray-100 rounded-xl shadow-[0_2px_15px_rgba(0,0,0,0.04)]">
              <h3 className="text-lg font-bold text-gray-900 mb-5 pb-3 border-b-2 border-[#02154F]">
                You May Also Like              </h3>
              <div className="flex flex-col gap-4">
                {sidebarRecent.map((post, i) => (
                  <Link
                    key={post._id || i}
                    href={`/blogs/${post.slug}`}
                    className="flex gap-4 group items-center"
                  >
                    <div className="w-[80px] h-[60px] flex-shrink-0 rounded-lg overflow-hidden border border-gray-200 bg-gray-100">
                      <img
                        src={
                          post.featureImage
                            ? `${API_BASE_URL}/${post.featureImage}`
                            : `https://picsum.photos/400/300?random=${i}`
                        }
                        alt={post.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-gray-800 leading-snug line-clamp-2 group-hover:text-[#02154F] transition-colors">
                        {post.title}
                      </p>
                      <div className="flex items-center gap-2 mt-1.5 text-[11px] text-gray-500 font-medium">
                        <span>{post.author || "Admin"}</span>
                        <span className="w-1 h-1 rounded-full bg-gray-300"></span>
                        <span>
                          {post.createdAt
                            ? new Date(post.createdAt).toLocaleDateString("en-US", {
                              day: "numeric",
                              month: "short",
                              year: "numeric",
                            })
                            : "Recent"}
                        </span>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            {/* ---- All Categories ---- */}
            <div className="mb-8 p-6 bg-white border border-gray-100 rounded-xl shadow-[0_2px_15px_rgba(0,0,0,0.04)]">
              <h3 className="text-lg font-bold text-gray-900 mb-5 pb-3 border-b-2 border-[#02154F]">
                All Categories
              </h3>
              <ul className="space-y-1">
                {/* All Categories total */}
                <li>
                  <Link
                    href="/blogs"
                    className="flex items-center justify-between py-2 border-b border-gray-50 hover:bg-gray-50 px-2 rounded transition"
                  >
                    <span className="text-sm font-semibold text-gray-800">All Categories</span>
                    <span className="text-xs font-bold text-[#02154F] bg-blue-50/50 px-2.5 py-0.5 rounded-md border border-blue-100/50">
                      {totalCategories}
                    </span>
                  </Link>
                </li>
                {categories.map((cat, i) => (
                  <li key={cat._id || i}>
                    <Link
                      href={`/blogs/category/${encodeURIComponent(cat.name)}`}
                      className="flex items-center justify-between py-2 border-b border-gray-50 hover:bg-gray-50 px-2 rounded transition"
                    >
                      <span className="text-sm text-gray-600 font-medium hover:text-[#02154F] transition-colors">
                        {cat.name ? cat.name.charAt(0).toUpperCase() + cat.name.slice(1) : "Uncategorized"}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* ---- All News ---- */}
            <div className="p-6 bg-white border border-gray-100 rounded-xl shadow-[0_2px_15px_rgba(0,0,0,0.04)]">
              <h3 className="text-lg font-bold text-gray-900 mb-5 pb-3 border-b-2 border-[#02154F]">
                All recent news
              </h3>
              <div className="grid grid-cols-2 gap-3">
                {allNewsList.map((post, i) => (
                  <Link
                    key={post._id || i}
                    href={`/blogs/${post.slug}`}
                    className="group flex flex-col"
                  >
                    <div className="w-full h-[90px] rounded-lg overflow-hidden border border-gray-200 bg-gray-100">
                      <img
                        src={
                          post.featureImage
                            ? `${API_BASE_URL}/${post.featureImage}`
                            : `https://picsum.photos/400/300?random=${i + 10}`
                        }
                        alt={post.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <p className="mt-2 text-xs font-semibold text-gray-700 leading-snug line-clamp-2 group-hover:text-[#02154F] transition-colors">
                      {post.title}
                    </p>
                    <div className="flex flex-col mt-1 text-[10px] text-gray-500 font-medium">
                      <span>{post.author || "Admin"}</span>
                      <span>
                        {post.createdAt
                          ? new Date(post.createdAt).toLocaleDateString("en-US", {
                            month: "short",
                            day: "numeric",
                            year: "numeric",
                          })
                          : "Recent"}
                      </span>
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            {/* ---- Promotional Banner ---- */}
            <div className="mt-8 rounded-xl overflow-hidden shadow-[0_2px_15px_rgba(0,0,0,0.04)] group relative block aspect-[4/5]">
              <div className="absolute inset-0 bg-gradient-to-t from-[#02154F]/90 to-transparent z-10" />
              <img
                src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&q=80"
                alt="Promo Banner"
                className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute bottom-0 left-0 w-full p-6 z-20">
                <span className="inline-block px-3 py-1 bg-[#FE344C] text-white text-[10px] font-bold uppercase tracking-widest rounded mb-3">
                  Special Offer
                </span>
                <h3 className="text-xl font-bold text-white mb-2 leading-tight">
                  Start Your Own Digital Business Today
                </h3>
                <p className="text-white/80 text-sm mb-4 line-clamp-2">
                  Get our premium software solutions at exclusive rates.
                </p>
                <div className="inline-flex items-center text-sm font-semibold text-[#FE344C] group-hover:text-white transition-colors cursor-pointer">
                  Learn More <span className="ml-2">→</span>
                </div>
              </div>
            </div>

            {/* ---- WhatsApp Support Button ---- */}
          </aside>
        </div>
      </div>

      <Footer />
    </>
  );
}
