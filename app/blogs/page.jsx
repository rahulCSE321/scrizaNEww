"use client";
import { Button } from "@/components/ui/button";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { useEffect, useRef, useState } from "react";
import { Users, ArrowRight } from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardTitle,
} from "@/components/ui/card";
import { useRouter } from "next/navigation";

export default function VerificationAPIPage() {
  const router = useRouter();

  const [blogPosts, setBlogPosts] = useState([]);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [blogLoading, setBlogLoading] = useState(false);
  const [blogError, setBlogError] = useState(null);

  const observerRef = useRef(null);

  const API_BASE_URL = "https://test.edu2all.in/blog";
  const LIMIT = 6;

  const fetchBlogs = async (pageNum) => {
    try {
      setBlogLoading(true);
      const response = await fetch(
        `${API_BASE_URL}/api/blogs/public?page=${pageNum}&limit=${LIMIT}`
      );

      if (!response.ok) {
        throw new Error("Failed to fetch blogs. Please try again later.");
      }

      const data = await response.json();
      const blogs = data.data || data;

      if (blogs?.length === 0) {
        setHasMore(false);
      } else {
        setBlogPosts((prev) => [...prev, ...blogs]);
      }

      setBlogError(null);
    } catch (error) {
      console.error("Error fetching blogs:", error);
      setBlogError(error.message);
    } finally {
      setBlogLoading(false);
    }
  };

  useEffect(() => {
    fetchBlogs(page);
  }, [page]);

  useEffect(() => {
    if (!hasMore || blogLoading) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setPage((prev) => prev + 1);
        }
      },
      { threshold: 1 }
    );

    if (observerRef.current) observer.observe(observerRef.current);

    return () => observer.disconnect();
  }, [hasMore, blogLoading]);

  return (
    <div className="min-h-screen bg-background">
      <Header currentPage="verification-api" />

      <section className="py-12 md:py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12 md:mb-16">
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4 leading-tight">
              Latest Blog Posts
            </h2>
            <p className="text-lg sm:text-xl text-gray-600 max-w-3xl mx-auto">
              Stay updated with the latest insights, trends, and innovations in
              technology and software development.
            </p>
            <div className="mt-6 h-1 w-24 bg-gradient-to-r from-[#02154F] to-[#FE344C] mx-auto rounded-full"></div>
          </div>

          {/* ============ ERROR FALLBACK UI ============ */}
          {!blogLoading && blogError && blogPosts.length === 0 && (
            <div className="text-center py-16">
              <div className="bg-red-50 border border-red-200 rounded-lg p-8 max-w-lg mx-auto">
                <h3 className="text-xl font-semibold text-red-600 mb-2">
                  Oops! Something went wrong
                </h3>
                <p className="text-gray-600 mb-4">
                  Unable to load blog posts right now.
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

          {/* ============ BLOG GRID ============ */}
          {!blogError && (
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
                        {post.author?.name || "Scriza Team"}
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

              {/* ============ SHIMMER LOADING CARDS ============ */}
              {blogLoading &&
                [...Array(6)].map((_, i) => (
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

          {/* Observer */}
          {hasMore && !blogError && <div ref={observerRef} className="h-10" />}

          {!hasMore && !blogError && (
            <p className="text-center text-gray-500 mt-10">
              🎉 You’ve reached the end
            </p>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
}
