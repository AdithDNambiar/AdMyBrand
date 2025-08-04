import SectionWrapper from "./SectionWrapper"
import SectionTitle from "./SectionTitle"

export default function Testimonials() {
  const reviews = [
    { name: "Anjali", review: "Amazing design and smooth user experience!" },
    { name: "Rahul", review: "My conversion rates doubled!" },
    { name: "Meera", review: "Super easy to customize and launch." }
  ]
  return (
    <SectionWrapper>
      <SectionTitle title="What People Say" />
      <div className="flex space-x-4 overflow-x-auto">
        {reviews.map((r, i) => (
          <div key={i} className="min-w-[250px] bg-glass backdrop-blur-glass p-4 rounded-lg border border-white/10">
            <p className="text-white/80 italic">“{r.review}”</p>
            <p className="mt-2 font-bold">{r.name}</p>
          </div>
        ))}
      </div>
    </SectionWrapper>
  )
}
