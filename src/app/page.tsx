import { ArrowRight, Images, Lock, Sparkles, Zap } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { APP_NAME } from "@/lib/constants";

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-[radial-gradient(circle_at_25%_5%,rgba(34,211,238,0.18),transparent_34%),radial-gradient(circle_at_85%_0%,rgba(168,85,247,0.16),transparent_30%),#05070d]">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5">
        <div className="text-xl font-semibold text-white">{APP_NAME}</div>
        <div className="flex gap-2">
          <ButtonLink href="/login" variant="ghost">Sign In</ButtonLink>
          <ButtonLink href="/register">Start Your Timeline</ButtonLink>
        </div>
      </nav>
      <section className="mx-auto grid min-h-[78vh] max-w-7xl items-center gap-10 px-5 py-12 lg:grid-cols-[1fr_0.9fr]">
        <div>
          <p className="text-sm uppercase tracking-[0.32em] text-cyan-200/80">Private immersive photo timelines</p>
          <h1 className="mt-5 max-w-4xl text-5xl font-semibold leading-tight text-white md:text-7xl">{APP_NAME}</h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-300">A premium digital memory vault for uploading, organizing, and scrolling through your life from the beginning to present day.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href="/register">Start Your Timeline <ArrowRight size={16} /></ButtonLink>
            <ButtonLink href="/pricing" variant="secondary">View Pricing</ButtonLink>
          </div>
        </div>
        <div className="glass rounded-lg p-4">
          <div className="grid grid-cols-2 gap-3">
            {["Sunset in Lisbon", "First apartment", "Winter trail", "Family table"].map((label, index) => (
              <div key={label} className={`rounded-lg border border-white/10 bg-gradient-to-br ${index % 2 ? "from-violet-400/30 to-cyan-300/10" : "from-cyan-300/25 to-white/5"} p-4 ${index === 0 ? "col-span-2 aspect-[2.1/1]" : "aspect-square"}`}>
                <div className="flex h-full flex-col justify-end">
                  <p className="text-sm font-medium text-white">{label}</p>
                  <p className="text-xs text-slate-300">Timeline moment</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="mx-auto grid max-w-7xl gap-4 px-5 pb-16 md:grid-cols-3">
        {[
          { icon: Lock, title: "Private by default", text: "Authenticated routes, owner-scoped records, and private R2 storage controls." },
          { icon: Images, title: "Image-first library", text: "Thumbnails, display images, albums, tags, favorites, filters, and metadata." },
          { icon: Sparkles, title: "AI-ready later", text: "Metadata structure is ready for summaries, OCR, detected objects, and smart search." },
        ].map((feature) => {
          const Icon = feature.icon;
          return (
            <article key={feature.title} className="glass rounded-lg p-5">
              <Icon className="text-cyan-200" />
              <h2 className="mt-4 text-lg font-semibold text-white">{feature.title}</h2>
              <p className="mt-2 text-sm leading-6 text-slate-400">{feature.text}</p>
            </article>
          );
        })}
      </section>
      <section className="border-t border-white/10 px-5 py-12 text-center">
        <Zap className="mx-auto text-cyan-200" />
        <h2 className="mt-4 text-3xl font-semibold text-white">Billing-ready foundation. Stripe coming soon.</h2>
      </section>
    </main>
  );
}
