// app/blog/[id]/page.tsx
"use client";

import { useParams } from "next/navigation";
import { usePost, useCreateComment } from "@/lib/queries";
import { useSession } from "next-auth/react";
import { useState } from "react";

export default function BlogDetailPage() {
  const params = useParams();
  const { data: session } = useSession();
  const { data: post, isLoading } = usePost(params.id as string);
  const createComment = useCreateComment();
  const [comment, setComment] = useState("");

  if (isLoading) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="animate-pulse">
          <div className="h-8 bg-gray-300 rounded w-3/4 mb-4"></div>
          <div className="h-4 bg-gray-300 rounded w-full mb-2"></div>
          <div className="h-4 bg-gray-300 rounded w-full mb-2"></div>
        </div>
      </div>
    );
  }

  if (!post) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-8">
        <p className="text-center text-gray-500">Post not found</p>
      </div>
    );
  }

  const handleCommentSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!comment.trim()) return;

    createComment.mutate(
      { content: comment, postId: post.id },
      {
        onSuccess: () => setComment(""),
      }
    );
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <article className="bg-white rounded-lg shadow-lg p-8 mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">{post.title}</h1>
        <div className="flex items-center text-gray-600 mb-6">
          <span>By {post.author.name}</span>
          <span className="mx-2">•</span>
          <span>{new Date(post.createdAt).toLocaleDateString()}</span>
        </div>
        <div className="prose max-w-none">
          {post.content.split("\n").map((paragraph: any, index: any) => (
            <p key={index} className="mb-4">
              {paragraph}
            </p>
          ))}
        </div>
      </article>

      {/* Comments Section */}
      <div className="bg-white rounded-lg shadow-lg p-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">
          Comments ({post.comments?.length || 0})
        </h2>

        {session && (
          <form onSubmit={handleCommentSubmit} className="mb-8">
            <textarea
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              placeholder="Write a comment..."
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
              rows={3}
            />
            <button
              type="submit"
              disabled={createComment.isPending}
              className="mt-2 bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 disabled:opacity-50"
            >
              {createComment.isPending ? "Posting..." : "Post Comment"}
            </button>
          </form>
        )}

        <div className="space-y-4">
          {post.comments?.map((comment: any) => (
            <div key={comment.id} className="border-l-4 border-gray-200 pl-4">
              <div className="flex items-center text-sm text-gray-600 mb-1">
                <span className="font-semibold">{comment.author.name}</span>
                <span className="mx-2">•</span>
                <span>{new Date(comment.createdAt).toLocaleDateString()}</span>
              </div>
              <p className="text-gray-800">{comment.content}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
