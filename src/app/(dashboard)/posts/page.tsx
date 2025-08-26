// app/(dashboard)/posts/page.tsx
"use client";

import { useSession } from "next-auth/react";
import Link from "next/link";
import { usePosts, useDeletePost } from "@/lib/queries";

export default function MyPostsPage() {
  const { data: session } = useSession();
  const { data, isLoading } = usePosts({ authorId: session?.user.id });
  const deletePost = useDeletePost();

  if (isLoading) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="animate-pulse">
          <div className="h-8 bg-gray-300 rounded w-1/4 mb-4"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold text-gray-900">My Posts</h1>
        <Link
          href="/posts/create"
          className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700"
        >
          Create New Post
        </Link>
      </div>

      {data?.posts.length === 0 ? (
        <p className="text-center text-gray-500 py-12">
          You haven't created any posts yet.
        </p>
      ) : (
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
                      <p className="mt-1 text-sm text-gray-500 line-clamp-2">
                        {post.content}
                      </p>
                      <div className="mt-2 text-sm text-gray-500">
                        {new Date(post.createdAt).toLocaleDateString()} •{" "}
                        {post._count.comments} comments
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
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
      )}
    </div>
  );
}
