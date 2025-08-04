"use client"
import SectionWrapper from "./SectionWrapper"
import SectionTitle from "./SectionTitle"

const articles = [
  {
    title: "How to Use Our Product Effectively",
    summary: "Tips and strategies to get the most value from our platform.",
    link: "#"
  },
  {
    title: "Top 5 Mistakes Businesses Make",
    summary: "Avoid these common pitfalls in 2025.",
    link: "#"
  },
  {
    title: "2025 Business Trends",
    summary: "Stay ahead with what’s coming in the tech and startup space.",
    link: "#"
  }
]

export default function Blog() {
  return (
    <SectionWrapper>
      <SectionTitle title="Resources & Blog" />
      <div className="grid gap-6 md:grid-cols-3">
        {articles.map((post, i) => (
          <a
            key={i}
            href={post.link}
            className="bg-white/10 backdrop-blur rounded-2xl p-6 hover:bg-white/20 transition text-white"
          >
            <h3 className="text-lg font-bold mb-2">{post.title}</h3>
            <p className="text-sm text-white/80">{post.summary}</p>
          </a>
        ))}
      </div>
    </SectionWrapper>
  )
}
