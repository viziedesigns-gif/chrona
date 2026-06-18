import { Database } from "lucide-react";
import { StorageCleanupButton } from "@/components/settings/StorageCleanupButton";
import { PLAN_LIMITS } from "@/lib/constants";
import { requireUser } from "@/lib/permissions";
import { getStorageUsage } from "@/lib/storage";
import { formatBytes } from "@/lib/utils";

export default async function SettingsPage() {
  const user = await requireUser();
  const storage = await getStorageUsage(user.id);
  const limit = PLAN_LIMITS.FREE.maxStorageBytes;
  const percent = Math.min((Number(storage.totalBytes) / limit) * 100, 100);

  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs uppercase tracking-[0.22em] text-white/60 sm:text-sm sm:tracking-[0.25em]">Settings</p>
        <h1 className="mt-2 text-3xl font-semibold text-white sm:text-4xl">Account and storage</h1>
      </div>
      <section className="glass rounded-lg p-4 sm:p-6">
        <Database className="text-white" />
        <h2 className="mt-4 text-2xl font-semibold text-white">Storage usage</h2>
        <p className="mt-2 text-slate-400">{formatBytes(storage.totalBytes)} used of {formatBytes(limit)} on the Free plan.</p>
        <div className="mt-5 h-3 overflow-hidden rounded-full bg-white/10">
          <div className="h-full rounded-full bg-white" style={{ width: `${percent}%` }} />
        </div>
        <StorageCleanupButton />
      </section>
      <section className="glass rounded-lg p-4 sm:p-6">
        <h2 className="text-2xl font-semibold text-white">Account controls</h2>
        <p className="mt-2 text-slate-400">Export and delete account workflows are intentionally placeholder-only for the MVP foundation.</p>
      </section>
    </div>
  );
}
