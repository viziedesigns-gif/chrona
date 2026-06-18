import { Search } from "lucide-react";
import { Button } from "@/components/ui/Button";

export function PhotoFilters({ searchParams }: { searchParams?: Record<string, string | string[] | undefined> }) {
  const value = (key: string) => {
    const item = searchParams?.[key];
    return Array.isArray(item) ? item[0] : item ?? "";
  };

  return (
    <form className="glass mb-6 grid gap-3 rounded-lg p-3 sm:p-4 md:grid-cols-6">
      <label className="md:col-span-2">
        <span className="sr-only">Search</span>
        <div className="flex items-center gap-2 rounded-md border border-white/10 bg-white/5 px-3">
          <Search size={16} className="text-slate-400" />
          <input name="search" defaultValue={value("search")} placeholder="Search title, description, filename" className="min-h-10 w-full bg-transparent text-sm text-white outline-none placeholder:text-slate-500" />
        </div>
      </label>
      <div className="grid grid-cols-2 gap-3 md:contents">
        <input name="year" defaultValue={value("year")} inputMode="numeric" placeholder="Year" className="focus-ring min-h-11 min-w-0 rounded-md border border-white/10 bg-white/5 px-3 text-sm text-white placeholder:text-slate-500" />
        <input name="month" defaultValue={value("month")} inputMode="numeric" placeholder="Month" className="focus-ring min-h-11 min-w-0 rounded-md border border-white/10 bg-white/5 px-3 text-sm text-white placeholder:text-slate-500" />
      </div>
      <select name="sort" defaultValue={value("sort") || "taken_desc"} className="focus-ring min-h-10 rounded-md border border-white/10 bg-[#111827] px-3 text-sm text-white">
        <option value="taken_desc">Newest taken</option>
        <option value="taken_asc">Oldest taken</option>
        <option value="uploaded_desc">Newest uploaded</option>
        <option value="uploaded_asc">Oldest uploaded</option>
      </select>
      <div className="flex gap-2">
        <label className="flex min-h-10 flex-1 items-center gap-2 rounded-md border border-white/10 bg-white/5 px-3 text-sm text-slate-300">
          <input name="favorite" type="checkbox" value="true" defaultChecked={value("favorite") === "true"} />
          Favorites
        </label>
        <Button type="submit" className="shrink-0">Filter</Button>
      </div>
    </form>
  );
}
