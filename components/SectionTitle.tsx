export default function SectionTitle({ title }: { title: string }) {
  return (
    <h2 className="text-3xl md:text-4xl font-bold mb-8 text-center">
      {title}
    </h2>
  )
}
