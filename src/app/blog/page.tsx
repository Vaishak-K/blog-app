// app/blog/page.tsx
"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePosts } from "@/lib/queries";
import { useInView } from "react-intersection-observer";

export default function BlogPage() {
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [allPosts, setAllPosts] = useState<any[]>([]);
  const { ref, inView } = useInView();

  const { data, isLoading } = usePosts({ page, search });

  useEffect(() => {
    if (data?.posts) {
      if (page === 1) {
        setAllPosts(data.posts);
      } else {
        setAllPosts((prev) => [...prev, ...data.posts]);
      }
    }
  }, [data, page]);

  useEffect(() => {
    if (inView && data?.pagination.page < data?.pagination.totalPages) {
      setPage((prev) => prev + 1);
    }
  }, [inView, data]);

  useEffect(() => {
    setPage(1);
    // setAllPosts([]);
  }, [search]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Blog Posts</h1>

      {/* Search */}
      <div className="mb-8">
        <input
          type="text"
          placeholder="Search posts by title, content, or author..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
        />
      </div>

      {/* Posts Grid */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {allPosts.map((post) => (
          <article
            key={post.id}
            className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition duration-200"
          >
            <div className="p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-2">
                <Link href={`/blog/${post.id}`} className="hover:text-blue-600">
                  {post.title}
                </Link>
              </h2>
              <p className="text-gray-600 mb-4 line-clamp-3">{post.content}</p>
              <div className="flex items-center justify-between text-sm text-gray-500">
                <span>By {post.author.name}</span>
                <span>{new Date(post.createdAt).toLocaleDateString()}</span>
              </div>
              <div className="mt-2 text-sm text-gray-500">
                {post._count.comments} comments
              </div>
            </div>
          </article>
        ))}
      </div>

      {isLoading && (
        <div className="text-center py-8">
          <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-gray-900"></div>
        </div>
      )}

      {/* Infinite scroll trigger */}
      <div ref={ref} className="h-10" />
    </div>
  );
}
