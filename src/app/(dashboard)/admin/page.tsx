// app/(dashboard)/admin/page.tsx
"use client";

import Link from "next/link";
import { useSession } from "next-auth/react";
import { redirect } from "next/navigation";
import { useQuery } from "@tanstack/react-query";

export default function AdminDashboard() {
  const { data: session } = useSession();

  // Fetch statistics
  const { data: stats } = useQuery({
    queryKey: ["admin-stats"],
    queryFn: async () => {
      const [usersRes, postsRes] = await Promise.all([
        fetch("/api/users"),
        fetch("/api/posts?limit=1"),
      ]);

      const users = await usersRes.json();
      const posts = await postsRes.json();

      return {
        totalUsers: users.length || 0,
        totalPosts: posts.pagination?.total || 0,
        adminUsers: users.filter((u: any) => u.role === "ADMIN").length || 0,
      };
    },
  });

  if (session?.user?.role !== "ADMIN") {
    redirect("/");
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Admin Dashboard</h1>

      {/* Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-lg font-semibold text-gray-700">Total Users</h3>
          <p className="text-3xl font-bold text-blue-600 mt-2">
            {stats?.totalUsers || 0}
          </p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-lg font-semibold text-gray-700">Total Posts</h3>
          <p className="text-3xl font-bold text-green-600 mt-2">
            {stats?.totalPosts || 0}
          </p>
        </div>
        <div className="bg-white p-6 rounded-lg shadow">
          <h3 className="text-lg font-semibold text-gray-700">Admin Users</h3>
          <p className="text-3xl font-bold text-purple-600 mt-2">
            {stats?.adminUsers || 0}
          </p>
        </div>
      </div>

      {/* Quick Links */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Link
          href="/admin/posts"
          className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition"
        >
          <h2 className="text-xl font-semibold text-gray-900 mb-2">
            Manage Posts
          </h2>
          <p className="text-gray-600">
            View, edit, and delete all posts in the system
          </p>
        </Link>

        <Link
          href="/admin/users"
          className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition"
        >
          <h2 className="text-xl font-semibold text-gray-900 mb-2">
            Manage Users
          </h2>
          <p className="text-gray-600">
            Create, edit, and manage all user accounts
          </p>
        </Link>
      </div>
    </div>
  );
}
