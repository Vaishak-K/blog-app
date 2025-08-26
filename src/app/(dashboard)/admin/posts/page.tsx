// app/(dashboard)/admin/posts/page.tsx
"use client";

import { useState } from "react";
import Link from "next/link";
import { usePosts, useDeletePost } from "@/lib/queries";
import { useSession } from "next-auth/react";
import { redirect } from "next/navigation";

export default function AdminPostsPage() {
  const { data: session } = useSession();
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState("");
  const { data, isLoading } = usePosts({ page, search });
  const deletePost = useDeletePost();

  if (session?.user?.role !== "ADMIN") {
    redirect("/");
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">
        Manage All Posts
      </h1>

      {/* Search */}
      <div className="mb-6">
        <input
          type="text"
          placeholder="Search posts..."
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setPage(1);
          }}
          className="w-full max-w-md px-4 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
        />
      </div>

      {isLoading ? (
        <div className="text-center py-8">
          <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-gray-900"></div>
        </div>
      ) : (
        <>
          <div className="bg-white shadow overflow-hidden sm:rounded-md">
            <ul className="divide-y divide-gray-200">
              {data?.posts.map((post: any) => (
                <li key={post.id}>
                  <div className="px-4 py-4 sm:px-6">
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <h3 className="text-lg font-medium text-gray-900">
                          {post.title}
                        </h3>
                        <p className="mt-1 text-sm text-gray-500">
                          By {post.author.name} •{" "}
                          {new Date(post.createdAt).toLocaleDateString()}
                        </p>
                        <p className="mt-1 text-sm text-gray-600 line-clamp-2">
                          {post.content}
                        </p>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Link
                          href={`/blog/${post.id}`}
                          className="text-gray-600 hover:text-gray-900 px-3 py-1 rounded border border-gray-600 hover:bg-gray-50"
                        >
                          View
                        </Link>
                        <Link
                          href={`/posts/edit/${post.id}`}
                          className="text-blue-600 hover:text-blue-900 px-3 py-1 rounded border border-blue-600 hover:bg-blue-50"
                        >
                          Edit
                        </Link>
                        <button
                          onClick={() => {
                            if (
                              confirm(
                                "Are you sure you want to delete this post?"
                              )
                            ) {
                              deletePost.mutate(post.id);
                            }
                          }}
                          className="text-red-600 hover:text-red-900 px-3 py-1 rounded border border-red-600 hover:bg-red-50"
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* Pagination */}
          {data?.pagination && data.pagination.totalPages > 1 && (
            <div className="mt-6 flex justify-center space-x-2">
              <button
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                disabled={page === 1}
                className="px-4 py-2 border border-gray-300 rounded-md disabled:opacity-50"
              >
                Previous
              </button>
              <span className="px-4 py-2">
                Page {page} of {data.pagination.totalPages}
              </span>
              <button
                onClick={() => setPage((p) => p + 1)}
                disabled={page === data.pagination.totalPages}
                className="px-4 py-2 border border-gray-300 rounded-md disabled:opacity-50"
              >
                Next
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
