import { notFound } from "next/navigation";
import { UserRole } from "@prisma/client";
import { StatCard } from "@/components/dashboard/StatCard";
import { requireUser } from "@/lib/permissions";
import { prisma } from "@/lib/prisma";
import { formatBytes } from "@/lib/utils";

export default async function AdminPage() {
  const user = await requireUser();
  if (user.role !== UserRole.ADMIN) notFound();
  const [users, photos, storage, recentUsers] = await Promise.all([
    prisma.user.count(),
    prisma.photo.count(),
    prisma.storageUsage.aggregate({ _sum: { totalBytes: true } }),
    prisma.user.findMany({ orderBy: { createdAt: "desc" }, take: 10, select: { id: true, email: true, name: true, role: true, createdAt: true } }),
  ]);

  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs uppercase tracking-[0.22em] text-white/60 sm:text-sm sm:tracking-[0.25em]">Admin</p>
        <h1 className="mt-2 text-3xl font-semibold text-white sm:text-4xl">Platform control</h1>
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        <StatCard label="Users" value={users} icon={null} />
        <StatCard label="Photos" value={photos} icon={null} />
        <StatCard label="Storage" value={formatBytes(storage._sum.totalBytes ?? 0)} icon={null} />
      </div>
      <section className="glass rounded-lg p-4 sm:p-6">
        <h2 className="text-2xl font-semibold text-white">Recent signups</h2>
        <div className="mt-4 overflow-x-auto">
          <table className="min-w-[620px] w-full text-left text-sm">
            <thead className="text-slate-400"><tr><th className="py-2">Email</th><th>Name</th><th>Role</th><th>Created</th></tr></thead>
            <tbody>
              {recentUsers.map((item) => (
                <tr key={item.id} className="border-t border-white/10">
                  <td className="py-3 text-white">{item.email}</td>
                  <td className="text-slate-300">{item.name ?? "-"}</td>
                  <td className="text-slate-300">{item.role}</td>
                  <td className="text-slate-400">{item.createdAt.toLocaleDateString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
