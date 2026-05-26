"use client";
import { Button } from "@/components/ui/button";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { useEffect, useState } from "react";
import { Users, ArrowRight } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardTitle,
} from "@/components/ui/card";
import { useRouter, useParams } from "next/navigation";
import Link from "next/link";

export default function CategoryBlogsPage() {
  const router = useRouter();
  const params = useParams();
  const category = decodeURIComponent(params.category || "");

  const [blogPosts, setBlogPosts] = useState([]);
  const [blogLoading, setBlogLoading] = useState(true);
  const [blogError, setBlogError] = useState(null);

  const API_BASE_URL = "https://test.edu2all.in/blog";

  useEffect(() => {
    async function fetchCategoryBlogs() {
      try {
        setBlogLoading(true);
        const response = await fetch(
          `${API_BASE_URL}/api/blogs/category/${encodeURIComponent(category)}`
        );

        if (!response.ok) {
          throw new Error("Failed to fetch blogs for this category.");
        }

        const data = await response.json();
        const blogs = data.data || data || [];
        setBlogPosts(Array.isArray(blogs) ? blogs : []);
        setBlogError(null);
      } catch (error) {
        console.error("Error fetching category blogs:", error);
        setBlogError(error.message);
      } finally {
        setBlogLoading(false);
      }
    }

    if (category) {
      fetchCategoryBlogs();
    }
  }, [category]);

  const displayCategory = category.charAt(0).toUpperCase() + category.slice(1);

  return (
    <div className="min-h-screen bg-background">
      <Header currentPage="verification-api" />

      {/* ================= HERO ================= */}
      <div className="relative h-[250px] w-full flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-[#02154F] to-[#FE344C]" />
        <div className="absolute inset-0 bg-black/20" />
        <div className="relative text-center text-white px-4 max-w-4xl mx-auto">
          <span className="inline-block bg-white/20 backdrop-blur px-4 py-1 rounded-full text-sm font-semibold mb-4">
            Category
          </span>
          <h1 className="text-3xl md:text-5xl font-bold leading-tight mb-2">
            {displayCategory}
          </h1>
          <p className="text-white/80 text-lg">
            Browse all blogs in this category
          </p>
        </div>
      </div>

      <section className="py-12 md:py-20 bg-white">
        <div className="container mx-auto px-4">
          {/* Back to all blogs */}
          <div className="mb-8">
            <Link
              href="/blogs"
              className="inline-flex items-center gap-2 text-[#02154F] font-semibold hover:text-[#FE344C] transition-colors"
            >
              ← Back to All Blogs
            </Link>
          </div>

          {/* ============ ERROR FALLBACK UI ============ */}
          {!blogLoading && blogError && blogPosts.length === 0 && (
            <div className="text-center py-16">
              <div className="bg-red-50 border border-red-200 rounded-lg p-8 max-w-lg mx-auto">
                <h3 className="text-xl font-semibold text-red-600 mb-2">
                  Oops! Something went wrong
                </h3>
                <p className="text-gray-600 mb-4">
                  Unable to load blog posts for this category.
                </p>
                <Button
                  onClick={() => window.location.reload()}
                  className="bg-[#02154F] hover:bg-[#011340]"
                >
                  Retry
                </Button>
              </div>
            </div>
          )}

          {/* ============ EMPTY STATE ============ */}
          {!blogLoading && !blogError && blogPosts.length === 0 && (
            <div className="text-center py-16">
              <p className="text-gray-500 text-lg">
                No blogs found in the "{displayCategory}" category.
              </p>
              <Link
                href="/blogs"
                className="inline-block mt-4 text-[#02154F] font-semibold hover:text-[#FE344C] transition-colors"
              >
                ← Browse all blogs
              </Link>
            </div>
          )}

          {/* ============ BLOG GRID ============ */}
          {!blogError && blogPosts.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {blogPosts.map((post, index) => (
                <Card
                  key={post._id || index}
                  onClick={() => router.push(`/blogs/${post.slug}`)}
                  className="group cursor-pointer hover:shadow-xl transition-all duration-300 border-0 bg-white overflow-hidden h-full flex flex-col"
                >
                  <div className="relative h-48 overflow-hidden">
                    <img
                      src={
                        post?.featureImage
                          ? `${API_BASE_URL}/${post.featureImage}`
                          : "https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=800"
                      }
                      alt={post.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      onError={(e) => {
                        e.target.src =
                          "https://images.unsplash.com/photo-1499750310107-5fef28a66643?w=800";
                      }}
                    />
                  </div>

                  <CardContent className="p-6 flex-1 flex flex-col">
                    <CardTitle className="text-xl mb-3 leading-tight line-clamp-2 group-hover:text-[#02154F] transition-colors">
                      {post.title || "Untitled"}
                    </CardTitle>

                    <CardDescription
                      className="text-gray-600 leading-relaxed mb-4 line-clamp-4 flex-1"
                      dangerouslySetInnerHTML={{
                        __html: post.content,
                      }}
                    />

                    <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                      <span className="flex items-center">
                        <Users className="h-4 w-4 mr-1" />
                        {post.author?.name || post.author || "Scriza Team"}
                      </span>
                      <span>
                        {post.createdAt
                          ? new Date(post.createdAt).toLocaleDateString("en-US", {
                              year: "numeric",
                              month: "short",
                              day: "numeric",
                            })
                          : "Recent"}
                      </span>
                    </div>

                    <Button
                      variant="link"
                      className="p-0 mt-auto text-[#02154F] font-semibold hover:text-[#FE344C] self-start"
                      onClick={(e) => {
                        e.stopPropagation();
                        router.push(`/blogs/${post.slug}`);
                      }}
                    >
                      Read More
                      <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}

          {/* ============ SHIMMER LOADING ============ */}
          {blogLoading && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[...Array(6)].map((_, i) => (
                <div
                  key={i}
                  className="animate-pulse bg-white rounded-xl shadow p-4 h-[420px]"
                >
                  <div className="h-48 bg-gray-200 rounded-lg mb-4"></div>
                  <div className="h-5 bg-gray-200 rounded w-3/4 mb-3"></div>
                  <div className="h-4 bg-gray-200 rounded w-full mb-2"></div>
                  <div className="h-4 bg-gray-200 rounded w-5/6 mb-2"></div>
                  <div className="h-4 bg-gray-200 rounded w-4/6 mb-6"></div>
                  <div className="flex justify-between">
                    <div className="h-4 bg-gray-200 rounded w-24"></div>
                    <div className="h-4 bg-gray-200 rounded w-20"></div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
}
