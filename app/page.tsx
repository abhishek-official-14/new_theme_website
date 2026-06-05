import Link from "next/link";
import { categories } from "@/lib/data";
import { FeatureCard, SearchBar } from "@/components/UI";

export default function Home() {
  return (
    <main>
      <section className="hero-grid overflow-hidden bg-white">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-16 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:px-8 lg:py-24">
          <div>
            <div className="inline-flex rounded-full border border-[#EAEAEA] bg-white px-4 py-2 text-sm font-semibold text-[#6D5DFE] shadow-soft">
              100% Free • Fast • Secure
            </div>
            <h1 className="mt-7 max-w-3xl text-5xl font-bold tracking-tight text-[#111827] sm:text-6xl lg:text-7xl">
              Free online tools for everyday tasks
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-[#6B7280]">
              Compress images, convert files, format text, calculate values, and finish simple tasks with a clean set of secure tools.
            </p>
            <div className="mt-9 flex flex-col gap-4 sm:flex-row">
              <Link href="/all-tools" className="inline-flex h-14 items-center justify-center rounded-2xl bg-[#6D5DFE] px-7 text-base font-semibold text-white shadow-soft transition hover:bg-[#5c4cf0]">
                Explore Tools
              </Link>
              <Link href="/all-tools" className="inline-flex h-14 items-center justify-center rounded-2xl border border-[#EAEAEA] bg-white px-7 text-base font-semibold text-[#111827] shadow-soft transition hover:border-[#6D5DFE] hover:text-[#6D5DFE]">
                Popular Tools
              </Link>
            </div>
          </div>
          <div className="relative">
            <div className="absolute -left-6 top-10 h-24 w-24 rounded-full bg-[#6D5DFE]/10 blur-2xl" />
            <div className="relative rounded-[28px] border border-[#EAEAEA] bg-white p-5 shadow-card">
              <div className="rounded-2xl border border-[#EAEAEA] bg-[#FAFAFA] p-5">
                <div className="flex items-center justify-between border-b border-[#EAEAEA] pb-4">
                  <div>
                    <p className="text-sm font-semibold text-[#111827]">Tool dashboard</p>
                    <p className="mt-1 text-xs text-[#6B7280]">Popular utilities</p>
                  </div>
                  <span className="rounded-full bg-[#6D5DFE]/10 px-3 py-1 text-xs font-semibold text-[#6D5DFE]">Live</span>
                </div>
                <div className="mt-5 grid gap-4">
                  {["Image Compressor", "PDF Converter", "Word Counter"].map((item, index) => (
                    <div key={item} className="flex items-center gap-4 rounded-2xl border border-[#EAEAEA] bg-white p-4 shadow-soft">
                      <span className="grid h-11 w-11 place-items-center rounded-2xl bg-[#6D5DFE]/10 text-[#6D5DFE]">{index + 1}</span>
                      <div className="flex-1">
                        <p className="text-sm font-semibold text-[#111827]">{item}</p>
                        <div className="mt-2 h-2 rounded-full bg-[#EAEAEA]">
                          <div className="h-2 rounded-full bg-[#6D5DFE]" style={{ width: `${86 - index * 16}%` }} />
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-5 grid grid-cols-3 gap-3 text-center">
                  {['Free', 'Fast', 'Secure'].map((label) => (
                    <div key={label} className="rounded-2xl bg-white p-4 text-sm font-semibold text-[#111827] shadow-soft">{label}</div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-12 sm:px-6 lg:px-8">
        <SearchBar placeholder="Search for tools like image compressor, PDF converter..." />
      </section>

      <section className="mx-auto max-w-7xl px-5 py-10 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-[#6D5DFE]">Categories</p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-[#111827]">Browse tool categories</h2>
          </div>
          <Link href="/all-tools" className="text-sm font-semibold text-[#6D5DFE]">View all tools →</Link>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((category) => (
            <Link key={category.name} href={category.name === "Image Tools" ? "/category/image-tools" : "/all-tools"} className="rounded-2xl border border-[#EAEAEA] bg-white p-6 shadow-soft transition hover:-translate-y-1 hover:border-[#6D5DFE]/40 hover:shadow-card">
              <span className="grid h-12 w-12 place-items-center rounded-2xl bg-[#6D5DFE]/10 text-xl">{category.icon}</span>
              <h3 className="mt-5 text-lg font-semibold text-[#111827]">{category.name}</h3>
              <p className="mt-3 text-sm leading-6 text-[#6B7280]">{category.description}</p>
              <p className="mt-5 text-sm font-semibold text-[#6D5DFE]">{category.tools}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-5 md:grid-cols-3">
          <FeatureCard icon="✓" title="100% Free">Every tool is available without subscriptions, hidden fees, or sign-up requirements.</FeatureCard>
          <FeatureCard icon="⚡" title="Super Fast">Optimized interfaces help you finish common file and text tasks in seconds.</FeatureCard>
          <FeatureCard icon="🔒" title="Secure">Simple privacy-first workflows keep your work safe and distraction free.</FeatureCard>
        </div>
      </section>
    </main>
  );
}
