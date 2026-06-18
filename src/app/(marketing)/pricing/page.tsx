import { ButtonLink } from "@/components/ui/Button";

const plans = [
  { name: "Free", price: "$0", detail: "500 photos and 2 GB storage" },
  { name: "Pro", price: "Coming soon", detail: "10,000 photos and 100 GB storage" },
  { name: "Family", price: "Coming soon", detail: "50,000 photos and 500 GB storage" },
];

export default function PricingPage() {
  return (
    <main className="min-h-screen bg-[#05070d] px-4 py-8 sm:px-5 sm:py-16">
      <div className="mx-auto max-w-6xl">
        <ButtonLink href="/" variant="ghost">Chroma</ButtonLink>
        <h1 className="mt-8 text-4xl font-semibold text-white sm:mt-10 sm:text-5xl">Plans for every memory vault</h1>
        <p className="mt-4 text-slate-400">Billing is coming soon. Plan limits are included in code for the SaaS foundation.</p>
        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {plans.map((plan) => (
            <article key={plan.name} className="glass rounded-lg p-5 sm:p-6">
              <h2 className="text-2xl font-semibold text-white">{plan.name}</h2>
              <p className="mt-4 text-3xl text-white">{plan.price}</p>
              <p className="mt-4 text-sm text-slate-400">{plan.detail}</p>
            </article>
          ))}
        </div>
      </div>
    </main>
  );
}
