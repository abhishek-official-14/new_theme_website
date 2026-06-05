import { SearchBar, SectionHeading, ToolCard } from "@/components/UI";
import { tools } from "@/lib/data";

const tabs = ["All", "Image Tools", "Converters", "Text Tools", "Calculators"];

export default function AllToolsPage() {
  return (
    <main className="mx-auto max-w-7xl px-5 py-16 sm:px-6 lg:px-8">
      <SectionHeading title="All Tools" subtitle="Find every free online tool in one clean library. Search by task or filter by category to get started quickly." />
      <div className="mt-10">
        <SearchBar placeholder="Search all tools..." />
      </div>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        {tabs.map((tab, index) => (
          <button key={tab} className={`rounded-full border px-5 py-2.5 text-sm font-semibold transition ${index === 0 ? "border-[#6D5DFE] bg-[#6D5DFE] text-white" : "border-[#EAEAEA] bg-white text-[#6B7280] hover:border-[#6D5DFE] hover:text-[#6D5DFE]"}`}>
            {tab}
          </button>
        ))}
      </div>
      <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {tools.map((tool) => (
          <ToolCard key={tool.name} tool={tool} />
        ))}
      </div>
      <div className="mt-12 text-center">
        <button className="h-14 rounded-2xl border border-[#EAEAEA] bg-white px-8 text-base font-semibold text-[#111827] shadow-soft transition hover:border-[#6D5DFE] hover:text-[#6D5DFE]">
          Load More
        </button>
      </div>
    </main>
  );
}
