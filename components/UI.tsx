import type { ReactNode } from "react";
import Link from "next/link";
import type { Tool } from "@/lib/data";

export function SearchBar({ placeholder = "Search tools..." }: { placeholder?: string }) {
  return (
    <div className="relative mx-auto w-full max-w-3xl">
      <span className="pointer-events-none absolute left-5 top-1/2 -translate-y-1/2 text-[#6B7280]">⌕</span>
      <input
        className="h-16 w-full rounded-2xl border border-[#EAEAEA] bg-white px-14 text-base text-[#111827] shadow-soft outline-none transition placeholder:text-[#9CA3AF] focus:border-[#6D5DFE] focus:ring-4 focus:ring-[#6D5DFE]/10"
        placeholder={placeholder}
      />
    </div>
  );
}

export function SectionHeading({ title, subtitle }: { title: string; subtitle?: string }) {
  return (
    <div className="mx-auto max-w-3xl text-center">
      <h1 className="text-4xl font-bold tracking-tight text-[#111827] sm:text-5xl">{title}</h1>
      {subtitle ? <p className="mt-5 text-lg leading-8 text-[#6B7280]">{subtitle}</p> : null}
    </div>
  );
}

export function ToolCard({ tool }: { tool: Tool }) {
  return (
    <Link href={tool.name === "Image Compressor" ? "/tools/image-compressor" : "#"} className="group flex min-h-44 flex-col rounded-2xl border border-[#EAEAEA] bg-white p-6 shadow-soft transition hover:-translate-y-1 hover:border-[#6D5DFE]/40 hover:shadow-card">
      <div className="mb-5 flex items-start justify-between gap-4">
        <span className="grid h-12 w-12 place-items-center rounded-2xl bg-[#6D5DFE]/10 text-xl font-semibold text-[#6D5DFE]">{tool.icon}</span>
        <span className="text-2xl text-[#9CA3AF] transition group-hover:translate-x-1 group-hover:text-[#6D5DFE]">→</span>
      </div>
      <h3 className="text-lg font-semibold text-[#111827]">{tool.name}</h3>
      <p className="mt-3 text-sm leading-6 text-[#6B7280]">{tool.description}</p>
    </Link>
  );
}

export function FeatureCard({ icon, title, children }: { icon: string; title: string; children: ReactNode }) {
  return (
    <div className="rounded-2xl border border-[#EAEAEA] bg-white p-6 text-center shadow-soft">
      <span className="mx-auto grid h-12 w-12 place-items-center rounded-2xl bg-[#6D5DFE]/10 text-xl text-[#6D5DFE]">{icon}</span>
      <h3 className="mt-5 text-lg font-semibold text-[#111827]">{title}</h3>
      <p className="mt-3 text-sm leading-6 text-[#6B7280]">{children}</p>
    </div>
  );
}
