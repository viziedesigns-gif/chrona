import { ArrowRight, Images, Lock, Sparkles, Zap } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { APP_NAME } from "@/lib/constants";

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-black">
      <nav className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-4 py-4 sm:px-5 sm:py-5">
        <div className="shrink-0 text-lg font-semibold text-white sm:text-xl">{APP_NAME}</div>
        <div className="flex min-w-0 gap-1 sm:gap-2">
          <ButtonLink href="/login" variant="ghost" className="px-3">Sign In</ButtonLink>
          <ButtonLink href="/register" className="px-3 sm:px-4">
            <span className="sm:hidden">Start</span>
            <span className="hidden sm:inline">Start Your Timeline</span>
          </ButtonLink>
        </div>
      </nav>
      <section className="mx-auto grid min-h-[78vh] max-w-7xl items-center gap-8 px-4 py-10 sm:px-5 sm:py-12 lg:grid-cols-[1fr_0.9fr]">
        <div>
          <p className="text-xs uppercase tracking-[0.24em] text-white/70 sm:text-sm sm:tracking-[0.32em]">Private immersive photo timelines</p>
          <h1 className="mt-5 max-w-4xl text-4xl font-semibold leading-tight text-white sm:text-5xl md:text-7xl">{APP_NAME}</h1>
          <p className="mt-5 max-w-2xl text-base leading-7 text-slate-300 sm:text-lg sm:leading-8">A premium digital memory vault for uploading, organizing, and scrolling through your life from the beginning to present day.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href="/register" className="flex-1 sm:flex-none">Start Your Timeline <ArrowRight size={16} /></ButtonLink>
            <ButtonLink href="/pricing" variant="secondary" className="flex-1 sm:flex-none">View Pricing</ButtonLink>
          </div>
        </div>
        <div className="glass rounded-lg p-4">
          <div className="grid grid-cols-2 gap-3">
            {["Sunset in Lisbon", "First apartment", "Winter trail", "Family table"].map((label, index) => (
              <div key={label} className={`rounded-lg border border-white/10 bg-gradient-to-br ${index % 2 ? "from-white/15 to-white/10" : "from-white/20 to-white/5"} p-4 ${index === 0 ? "col-span-2 aspect-[2.1/1]" : "aspect-square"}`}>
                <div className="flex h-full flex-col justify-end">
                  <p className="text-sm font-medium text-white">{label}</p>
                  <p className="text-xs text-slate-300">Timeline moment</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="mx-auto grid max-w-7xl gap-4 px-4 pb-16 sm:px-5 md:grid-cols-3">
        {[
          { icon: Lock, title: "Private by default", text: "Authenticated routes, owner-scoped records, and private R2 storage controls." },
          { icon: Images, title: "Image-first library", text: "Thumbnails, display images, albums, tags, favorites, filters, and metadata." },
          { icon: Sparkles, title: "AI-ready later", text: "Metadata structure is ready for summaries, OCR, detected objects, and smart search." },
        ].map((feature) => {
          const Icon = feature.icon;
          return (
            <article key={feature.title} className="glass rounded-lg p-5">
              <Icon className="text-white" />
              <h2 className="mt-4 text-lg font-semibold text-white">{feature.title}</h2>
              <p className="mt-2 text-sm leading-6 text-slate-400">{feature.text}</p>
            </article>
          );
        })}
      </section>
      <section className="border-t border-white/10 px-5 py-12 text-center">
        <Zap className="mx-auto text-white" />
        <h2 className="mt-4 text-2xl font-semibold text-white sm:text-3xl">Billing-ready foundation. Stripe coming soon.</h2>
      </section>
    </main>
  );
}
