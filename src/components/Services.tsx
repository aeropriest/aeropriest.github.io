import { Mail } from "lucide-react";
import { profile } from "@/data/projects";

const offers = [
  {
    title: "Tech or AI review",
    length: "About 2 weeks",
    text: "I read the product and the code, then give you a written plan: what to fix, what to build next and what to skip.",
  },
  {
    title: "MVP or AI feature build",
    length: "About 4–6 weeks",
    text: "A working mobile or web product, or an LLM feature inside the one you have. Flutter, React Native, Next.js.",
  },
  {
    title: "Fractional CTO",
    length: "About a day a week",
    text: "Roadmap, architecture, vendor and hiring decisions, with hands-on delivery when it is needed.",
  },
  {
    title: "Patenting your tech",
    length: "Per invention",
    text: "Find what is worth protecting, search prior art and prepare the filing with your patent attorney. I am the sole inventor on a granted Hong Kong short-term patent, with US and PCT applications.",
  },
];

export function Services() {
  return (
    <section id="services" className="mx-auto max-w-6xl scroll-mt-20 px-4 pb-12 sm:px-6 md:pb-16">
      <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">Work with me</h2>
      <p className="mt-2 max-w-xl text-sm text-muted">
        For founders without a strong tech lead. Start with a small piece of work and carry on if it helps.
      </p>
      <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {offers.map((o) => (
          <li key={o.title} className="card rounded-xl p-5">
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted">{o.length}</p>
            <h3 className="mt-2 text-lg font-semibold tracking-tight">{o.title}</h3>
            <p className="mt-2 text-sm text-muted">{o.text}</p>
          </li>
        ))}
      </ul>
      <a
        href={`mailto:${profile.email}?subject=Project%20enquiry`}
        className="mt-6 inline-flex items-center gap-2 rounded-full bg-fg px-4 py-2 text-sm font-medium text-bg hover:opacity-90"
      >
        <Mail size={14} /> Start a conversation
      </a>
    </section>
  );
}
