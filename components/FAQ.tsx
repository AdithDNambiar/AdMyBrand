"use client"
import { useState } from "react"
import { ChevronDown, ChevronUp } from "lucide-react"
import SectionWrapper from "./SectionWrapper"
import SectionTitle from "./SectionTitle"

const faqs = [
  { q: "Is this page mobile friendly?", a: "Absolutely! Designed mobile-first with full responsiveness." },
  { q: "How do I get started?", a: "Just click the 'Get Started' button and follow the steps." },
  { q: "Can I customize the design?", a: "Yes, every section is fully customizable for your brand." },
  { q: "Does it support SEO?", a: "Yes, it’s optimized for fast loading and SEO best practices." },
  { q: "What tech stack is used?", a: "Next.js 14, TypeScript, Tailwind CSS and Framer Motion." },
  { q: "Can I integrate my backend?", a: "Of course, it's built to scale and integrate with APIs." },
]

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(null)

  return (
    <SectionWrapper>
      <SectionTitle title="FAQs" />
      <div className="space-y-4 max-w-3xl mx-auto">
        {faqs.map((faq, i) => (
          <div key={i} className="bg-white/10 backdrop-blur-sm p-4 rounded-2xl shadow-lg transition-all duration-300">
            <button
              onClick={() => setOpen(open === i ? null : i)}
              className="flex justify-between items-center w-full text-left font-medium text-white hover:text-yellow-300"
            >
              <span>{faq.q}</span>
              {open === i ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
            </button>
            {open === i && (
              <p className="text-sm text-white/80 mt-2 transition-all duration-300">{faq.a}</p>
            )}
          </div>
        ))}
      </div>
    </SectionWrapper>
  )
}
