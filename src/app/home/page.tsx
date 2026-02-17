"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";

const mockProjects = [
  { id: 1, name: "Website Redesign", status: "In Progress", progress: 65 },
  { id: 2, name: "Mobile App", status: "Planning", progress: 20 },
  { id: 3, name: "API Integration", status: "Completed", progress: 100 },
  { id: 4, name: "Database Migration", status: "In Progress", progress: 45 },
];

const mockStats = [
  { label: "Active Projects", value: "12", color: "bg-slate-100" },
  { label: "Tasks Completed", value: "48", color: "bg-emerald-50" },
  { label: "Team Members", value: "8", color: "bg-amber-50" },
  { label: "Hours Logged", value: "256", color: "bg-sky-50" },
];

export default function HomePage() {
  const { isAuthenticated, user, logout } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!isAuthenticated) {
      router.push("/login");
    }
  }, [isAuthenticated, router]);

  if (!isAuthenticated) {
    return null;
  }

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="bg-white border-b border-slate-200">
        <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-xl font-semibold text-slate-800">Dashboard</h1>
          <div className="flex items-center gap-4">
            <span className="text-sm text-slate-600">
              Welcome, <strong>{user?.name}</strong>
            </span>
            <button
              onClick={logout}
              className="px-3 py-1.5 text-sm bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-md transition-colors"
            >
              Logout
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-4 py-8">
        {/* Stats Grid */}
        <section className="mb-8">
          <h2 className="text-lg font-medium text-slate-700 mb-4">Overview</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {mockStats.map((stat) => (
              <div
                key={stat.label}
                className={`${stat.color} p-4 rounded-lg border border-slate-200`}
              >
                <p className="text-2xl font-semibold text-slate-800">
                  {stat.value}
                </p>
                <p className="text-sm text-slate-600">{stat.label}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Projects */}
        <section>
          <h2 className="text-lg font-medium text-slate-700 mb-4">Projects</h2>
          <div className="bg-white rounded-lg border border-slate-200 overflow-hidden">
            <table className="w-full">
              <thead className="bg-slate-50">
                <tr>
                  <th className="text-left px-4 py-3 text-sm font-medium text-slate-600">
                    Project
                  </th>
                  <th className="text-left px-4 py-3 text-sm font-medium text-slate-600">
                    Status
                  </th>
                  <th className="text-left px-4 py-3 text-sm font-medium text-slate-600">
                    Progress
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {mockProjects.map((project) => (
                  <tr key={project.id} className="hover:bg-slate-50">
                    <td className="px-4 py-3 text-sm text-slate-800">
                      {project.name}
                    </td>
                    <td className="px-4 py-3">
                      <span
                        className={`inline-block px-2 py-1 text-xs rounded-full ${
                          project.status === "Completed"
                            ? "bg-emerald-100 text-emerald-700"
                            : project.status === "In Progress"
                            ? "bg-amber-100 text-amber-700"
                            : "bg-slate-100 text-slate-700"
                        }`}
                      >
                        {project.status}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <div className="flex-1 h-2 bg-slate-100 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-slate-600 rounded-full"
                            style={{ width: `${project.progress}%` }}
                          />
                        </div>
                        <span className="text-xs text-slate-500 w-8">
                          {project.progress}%
                        </span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Recent Activity */}
        <section className="mt-8">
          <h2 className="text-lg font-medium text-slate-700 mb-4">
            Recent Activity
          </h2>
          <div className="bg-white rounded-lg border border-slate-200 p-4 space-y-3">
            {[
              { action: "Completed task", item: "Update documentation", time: "2 hours ago" },
              { action: "Added comment", item: "API Integration", time: "4 hours ago" },
              { action: "Created task", item: "Fix login bug", time: "Yesterday" },
              { action: "Closed issue", item: "Performance optimization", time: "2 days ago" },
            ].map((activity, index) => (
              <div
                key={index}
                className="flex items-center justify-between py-2 border-b border-slate-100 last:border-0"
              >
                <div>
                  <span className="text-sm text-slate-600">{activity.action}: </span>
                  <span className="text-sm font-medium text-slate-800">
                    {activity.item}
                  </span>
                </div>
                <span className="text-xs text-slate-400">{activity.time}</span>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
