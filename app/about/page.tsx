import Link from "next/link";
import { FeatureCard, SectionHeading } from "@/components/UI";

export default function AboutPage() {
  return (
    <main className="mx-auto max-w-7xl px-5 py-16 sm:px-6 lg:px-8">
      <SectionHeading title="About ToolKit" subtitle="We build clean, free, and reliable tools that help people finish everyday digital tasks without friction." />

      <section className="mt-14 grid items-center gap-10 lg:grid-cols-2">
        <div className="space-y-8">
          <div className="rounded-2xl border border-[#EAEAEA] bg-white p-7 shadow-soft">
            <h2 className="text-2xl font-semibold text-[#111827]">Who We Are</h2>
            <p className="mt-4 leading-7 text-[#6B7280]">
              ToolKit is a simple online workspace for practical utilities. Our pages are designed to be clear, lightweight, and easy to understand so anyone can complete common tasks confidently.
            </p>
          </div>
          <div className="rounded-2xl border border-[#EAEAEA] bg-white p-7 shadow-soft">
            <h2 className="text-2xl font-semibold text-[#111827]">Our Mission</h2>
            <p className="mt-4 leading-7 text-[#6B7280]">
              Our mission is to make helpful tools available to everyone for free, with professional interfaces that avoid clutter, confusion, and unnecessary steps.
            </p>
          </div>
        </div>
        <div className="rounded-[28px] border border-[#EAEAEA] bg-white p-6 shadow-card">
          <div className="rounded-2xl bg-[#FAFAFA] p-8">
            <div className="mx-auto grid h-24 w-24 place-items-center rounded-[28px] bg-[#6D5DFE] text-4xl text-white shadow-soft">T</div>
            <div className="mt-8 space-y-4">
              {["Clean user experience", "Free online utilities", "Built for speed", "Safe everyday workflows"].map((item) => (
                <div key={item} className="flex items-center gap-4 rounded-2xl border border-[#EAEAEA] bg-white p-4">
                  <span className="grid h-9 w-9 place-items-center rounded-full bg-[#6D5DFE]/10 text-[#6D5DFE]">✓</span>
                  <span className="font-medium text-[#111827]">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        <FeatureCard icon="✓" title="100% Free">Open access to useful tools with no subscriptions or surprise fees.</FeatureCard>
        <FeatureCard icon="☝" title="Easy To Use">Simple layouts and clear actions make each tool approachable.</FeatureCard>
        <FeatureCard icon="⚡" title="Fast & Reliable">Lightweight pages help you complete tasks quickly and consistently.</FeatureCard>
        <FeatureCard icon="🔒" title="Secure & Safe">We prioritize trustworthy, privacy-minded product experiences.</FeatureCard>
      </section>

      <section className="mt-14 rounded-[28px] border border-[#EAEAEA] bg-[#6D5DFE] px-6 py-12 text-center shadow-card sm:px-10">
        <h2 className="text-3xl font-bold tracking-tight text-white">Have a question or tool idea?</h2>
        <p className="mx-auto mt-4 max-w-2xl leading-7 text-white/80">We are always improving ToolKit and would love to hear what would help your workflow.</p>
        <Link href="#" className="mt-7 inline-flex h-14 items-center justify-center rounded-2xl bg-white px-8 text-base font-semibold text-[#6D5DFE] shadow-soft">
          Contact Us
        </Link>
      </section>
    </main>
  );
}
