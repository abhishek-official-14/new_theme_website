import Link from "next/link";
import { FeatureCard } from "@/components/UI";

export default function ImageCompressorPage() {
  return (
    <main className="mx-auto max-w-5xl px-5 py-14 sm:px-6 lg:px-8">
      <nav className="text-sm text-[#6B7280]">
        <Link href="/" className="hover:text-[#6D5DFE]">Home</Link>
        <span className="mx-2">/</span>
        <Link href="/category/image-tools" className="hover:text-[#6D5DFE]">Image Tools</Link>
        <span className="mx-2">/</span>
        <span className="font-medium text-[#111827]">Image Compressor</span>
      </nav>

      <section className="mt-10 text-center">
        <h1 className="text-4xl font-bold tracking-tight text-[#111827] sm:text-5xl">Image Compressor</h1>
        <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-[#6B7280]">
          Compress JPG, PNG, and WebP images with a fast, clean workflow that keeps your photos looking sharp.
        </p>
      </section>

      <section className="mt-12 rounded-[28px] border border-[#EAEAEA] bg-white p-5 shadow-card sm:p-8">
        <div className="rounded-2xl border-2 border-dashed border-[#EAEAEA] bg-[#FAFAFA] px-6 py-14 text-center">
          <span className="mx-auto grid h-16 w-16 place-items-center rounded-2xl bg-[#6D5DFE]/10 text-3xl text-[#6D5DFE]">↑</span>
          <h2 className="mt-6 text-2xl font-semibold text-[#111827]">Upload your image</h2>
          <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-[#6B7280]">Drag and drop your file here, or choose a file from your device to begin compression.</p>
          <button className="mt-7 h-14 rounded-2xl bg-[#6D5DFE] px-8 text-base font-semibold text-white shadow-soft transition hover:bg-[#5c4cf0]">
            Choose File
          </button>
          <p className="mt-5 text-sm text-[#6B7280]">Supported formats: JPG, PNG, WebP</p>
        </div>

        <div className="mt-8 rounded-2xl border border-[#EAEAEA] bg-white p-6">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h3 className="text-lg font-semibold text-[#111827]">Compression Level</h3>
              <p className="mt-1 text-sm text-[#6B7280]">Choose a balanced level for quality and file size.</p>
            </div>
            <span className="rounded-full bg-[#6D5DFE]/10 px-4 py-2 text-sm font-semibold text-[#6D5DFE]">75%</span>
          </div>
          <input className="mt-6 w-full accent-[#6D5DFE]" type="range" min="1" max="100" defaultValue="75" />
        </div>

        <button className="mt-8 h-14 w-full rounded-2xl bg-[#6D5DFE] text-base font-semibold text-white shadow-soft transition hover:bg-[#5c4cf0]">
          Compress Image
        </button>
      </section>

      <section className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        <FeatureCard icon="⚡" title="Fast Compression">Reduce file sizes quickly with an easy, focused interface.</FeatureCard>
        <FeatureCard icon="✦" title="High Quality">Keep images clear while creating lighter files for sharing.</FeatureCard>
        <FeatureCard icon="✓" title="100% Free">Use the compressor any time with no account required.</FeatureCard>
        <FeatureCard icon="🔒" title="Secure">A privacy-minded workflow for personal and professional files.</FeatureCard>
      </section>
    </main>
  );
}
