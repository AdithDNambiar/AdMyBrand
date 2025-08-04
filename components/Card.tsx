interface CardProps {
  title: string
  children: React.ReactNode
  className?: string
}
export default function Card({ title, children, className }: CardProps) {
  return (
    <div className={`bg-glass backdrop-blur-glass p-6 rounded-xl border border-white/10 shadow-lg ${className}`}>
      <h3 className="text-xl font-bold mb-2">{title}</h3>
      {children}
    </div>
  )
}
