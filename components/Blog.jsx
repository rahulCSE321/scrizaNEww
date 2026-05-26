import React from "react";
import { Button } from "@mui/material";
import { ArrowRight, Users } from "lucide-react";

const Blog = ({ blogPosts = [], blogLoading = false, blogError = null }) => {
  if (blogLoading) {
    return (
      <div className="text-center py-16">
        <div className="animate-spin w-10 h-10 border-4 border-[#02154F] border-t-transparent rounded-full mx-auto" />
        <p className="mt-4 text-gray-600">Loading blogs...</p>
      </div>
    );
  }

  if (blogError) {
    return (
      <div className="text-center py-16 text-red-600">
        Failed to load blogs. Please try again.
      </div>
    );
  }

  return (
    <section className="py-14">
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
      <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-3">
        {blogPosts && blogPosts.length > 0 ? (
          blogPosts.map((post, index) => (
            <article
              key={post._id || index}
              className="bg-white rounded-xl shadow hover:shadow-xl transition-all overflow-hidden flex flex-col"
            >
              {/* Image */}
              <div className="h-52 overflow-hidden">
                <img
                  src={post.image || "/blogs1.jpeg"}
                  alt={post.title}
                  className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                  onError={(e) => {
                    e.target.src = "/blogs1.jpeg";
                  }}
                />
              </div>

              {/* Content */}
              <div className="p-6 flex flex-col flex-1">
                <h3 className="text-xl font-semibold text-gray-900 mb-2 line-clamp-2">
                  {post.title}
                </h3>

                <div
                  className="text-gray-600 text-sm mb-4 line-clamp-3"
                  dangerouslySetInnerHTML={{
                    __html: post.description || post.content,
                  }}
                />

                <div className="mt-auto flex items-center justify-between text-sm text-gray-500">
                  <span className="flex items-center gap-1">
                    <Users size={14} />
                    {post.author || "Admin"}
                  </span>

                  <Button
                    size="small"
                    className="text-[#02154F] hover:text-[#2e6e64]"
                    endIcon={<ArrowRight size={16} />}
                  >
                    Read More
                  </Button>
                </div>
              </div>
            </article>
          ))
        ) : (
          <div className="col-span-full text-center py-16">
            <p className="text-lg font-medium text-gray-500">
              No blogs found 🚫
            </p>
          </div>
        )}
      </div>
    </section>
  );
};

export default Blog;
