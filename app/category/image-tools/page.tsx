import Link from "next/link";
import { SearchBar, SectionHeading, ToolCard } from "@/components/UI";
import { imageTools } from "@/lib/data";

export default function ImageToolsPage() {
  return (
    <main className="mx-auto max-w-7xl px-5 py-16 sm:px-6 lg:px-8">
      <SectionHeading title="Image Tools" subtitle="Compress, resize, and convert images with simple, free tools designed for fast everyday use." />
      <div className="mt-10">
        <SearchBar placeholder="Search image tools..." />
      </div>
      <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {imageTools.map((tool) => (
          <ToolCard key={tool.name} tool={tool} />
        ))}
      </div>
      <div className="mt-12 text-center">
        <Link href="/all-tools" className="inline-flex h-14 items-center justify-center rounded-2xl bg-[#6D5DFE] px-8 text-base font-semibold text-white shadow-soft transition hover:bg-[#5c4cf0]">
          View All Tools
        </Link>
      </div>
    </main>
  );
}
